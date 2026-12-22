import logging
from decimal import Decimal
from django.conf import settings
from django.contrib.auth import get_user_model
from django.db.models import Q, Sum
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from core.models import MenuItem, Order, Restaurant
from core.serializers import (
    AdminOrderSerializer,
    AdminOrderStatusSerializer,
    AssistantChatRequestSerializer,
    LoginSerializer,
    MenuItemSerializer,
    OrderSerializer,
    RegisterSerializer,
    RestaurantSerializer,
    UserSerializer,
)
from core.services.gemini_service import (
    GeminiConfigError,
    GeminiServiceError,
    generate_food_assistant_reply,
)
from core.services.menu_query_service import (
    format_menu_context,
    get_relevant_menu_items,
    validate_recommended_items,
)

logger = logging.getLogger(__name__)

User = get_user_model()


@api_view(['GET'])
@permission_classes([AllowAny])
def health_check(request):
    """Health check endpoint returning system status."""
    return Response(
        {
            "status": "ok",
            "app": "FoodEase",
        },
        status=status.HTTP_200_OK,
    )


@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    """Register a new customer account and return an auth token."""
    serializer = RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = serializer.save()
    token, _ = Token.objects.get_or_create(user=user)
    return Response(
        {
            'token': token.key,
            'user': UserSerializer(user).data,
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(['POST'])
@permission_classes([AllowAny])
def login_user(request):
    """Authenticate customer credentials and return an auth token."""
    serializer = LoginSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = serializer.validated_data['user']
    token, _ = Token.objects.get_or_create(user=user)
    return Response(
        {
            'token': token.key,
            'user': UserSerializer(user).data,
        },
        status=status.HTTP_200_OK,
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_user(request):
    """Invalidate the authenticated user's token."""
    Token.objects.filter(user=request.user).delete()
    return Response(
        {'detail': 'Successfully logged out.'},
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user(request):
    """Return the currently authenticated user's profile."""
    return Response(UserSerializer(request.user).data, status=status.HTTP_200_OK)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def order_list_create(request):
    """
    GET: Return only the authenticated customer's orders, newest first.
    POST: Create a new Cash on Delivery (COD) order associated with request.user.
    """
    if request.method == 'GET':
        orders = Order.objects.filter(user=request.user).prefetch_related('items')
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    serializer = OrderSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    order = serializer.save(user=request.user)
    return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_dashboard_stats(request):
    """Return aggregate order, customer, and delivered revenue statistics for staff."""
    delivered_agg = Order.objects.filter(
        status=Order.STATUS_DELIVERED
    ).aggregate(total_revenue=Sum('total'))
    delivered_revenue = delivered_agg['total_revenue'] or Decimal('0.00')

    return Response(
        {
            'total_orders': Order.objects.count(),
            'pending_orders': Order.objects.filter(status=Order.STATUS_PENDING).count(),
            'preparing_orders': Order.objects.filter(status=Order.STATUS_PREPARING).count(),
            'out_for_delivery_orders': Order.objects.filter(
                status=Order.STATUS_OUT_FOR_DELIVERY
            ).count(),
            'delivered_orders': Order.objects.filter(status=Order.STATUS_DELIVERED).count(),
            'total_customers': User.objects.filter(is_staff=False).count(),
            'delivered_revenue': f'{delivered_revenue:.2f}',
        },
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_order_list(request):
    """Return all orders newest first, with optional ?status= filtering."""
    orders = Order.objects.select_related('user').prefetch_related('items').all()
    status_filter = request.query_params.get('status')
    if status_filter:
        valid_statuses = {choice[0] for choice in Order.STATUS_CHOICES}
        if status_filter not in valid_statuses:
            return Response(
                {'detail': f'Invalid status filter "{status_filter}".'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        orders = orders.filter(status=status_filter)

    serializer = AdminOrderSerializer(orders, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['PATCH'])
@permission_classes([IsAdminUser])
def admin_order_update_status(request, order_id: int):
    """Update an order's status (staff only)."""
    order = get_object_or_404(
        Order.objects.select_related('user').prefetch_related('items'),
        pk=order_id,
    )
    serializer = AdminOrderStatusSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    order.status = serializer.validated_data['status']
    order.save(update_fields=['status'])
    return Response(AdminOrderSerializer(order).data, status=status.HTTP_200_OK)


def _require_admin_for_write(request):
    """Return 401/403 Response if non-GET request is not from an authenticated staff user."""
    if not request.user or not request.user.is_authenticated:
        return Response(
            {'detail': 'Authentication credentials were not provided.'},
            status=status.HTTP_401_UNAUTHORIZED,
        )
    if not request.user.is_staff:
        return Response(
            {'detail': 'You do not have permission to perform this action.'},
            status=status.HTTP_403_FORBIDDEN,
        )
    return None


def _get_restaurant_by_id_or_slug(identifier: str, active_only: bool = True):
    qs = Restaurant.objects.filter(is_active=True) if active_only else Restaurant.objects.all()
    if identifier.isdigit():
        return get_object_or_404(qs, pk=int(identifier))
    return get_object_or_404(qs, slug=identifier)


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def restaurant_list_create(request):
    """
    GET: Public list of active restaurants (supports ?search= and ?cuisine=).
    POST: Admin-only creation of a restaurant.
    """
    if request.method == 'POST':
        denied = _require_admin_for_write(request)
        if denied:
            return denied
        serializer = RestaurantSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    restaurants = Restaurant.objects.filter(is_active=True)
    search = request.query_params.get('search', '').strip()
    cuisine = request.query_params.get('cuisine', '').strip()

    if search:
        restaurants = restaurants.filter(
            Q(name__icontains=search) | Q(cuisine_type__icontains=search)
        )
    if cuisine and cuisine.lower() != 'all':
        restaurants = restaurants.filter(cuisine_type__icontains=cuisine)

    serializer = RestaurantSerializer(restaurants, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET', 'PATCH', 'DELETE'])
@permission_classes([AllowAny])
def restaurant_detail(request, restaurant_id: str):
    """
    GET: Public restaurant details (by numeric id or slug).
    PATCH/DELETE: Admin-only update or deactivation/deletion.
    """
    if request.method in ('PATCH', 'DELETE'):
        denied = _require_admin_for_write(request)
        if denied:
            return denied
        restaurant = _get_restaurant_by_id_or_slug(restaurant_id, active_only=False)
        if request.method == 'DELETE':
            restaurant.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        serializer = RestaurantSerializer(restaurant, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_200_OK)

    restaurant = _get_restaurant_by_id_or_slug(restaurant_id, active_only=True)
    return Response(RestaurantSerializer(restaurant).data, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def restaurant_menu(request, restaurant_id: str):
    """GET: Public available menu items for a specific restaurant."""
    restaurant = _get_restaurant_by_id_or_slug(restaurant_id, active_only=True)
    items = restaurant.menu_items.filter(is_available=True)

    search = request.query_params.get('search', '').strip()
    category = request.query_params.get('category', '').strip()
    if search:
        items = items.filter(Q(name__icontains=search) | Q(description__icontains=search))
    if category and category.lower() != 'all':
        items = items.filter(category__iexact=category)

    return Response(MenuItemSerializer(items, many=True).data, status=status.HTTP_200_OK)


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def menu_item_list_create(request):
    """
    GET: Public list of available menu items (supports ?search=, ?category=, ?restaurant=).
    POST: Admin-only creation of a menu item.
    """
    if request.method == 'POST':
        denied = _require_admin_for_write(request)
        if denied:
            return denied
        serializer = MenuItemSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    items = MenuItem.objects.select_related('restaurant').filter(
        is_available=True, restaurant__is_active=True
    )
    search = request.query_params.get('search', '').strip()
    category = request.query_params.get('category', '').strip()
    restaurant_param = request.query_params.get('restaurant', '').strip()

    if search:
        items = items.filter(Q(name__icontains=search) | Q(description__icontains=search))
    if category and category.lower() != 'all':
        items = items.filter(category__iexact=category)
    if restaurant_param:
        if restaurant_param.isdigit():
            items = items.filter(restaurant_id=int(restaurant_param))
        else:
            items = items.filter(restaurant__slug=restaurant_param)

    return Response(MenuItemSerializer(items, many=True).data, status=status.HTTP_200_OK)


@api_view(['GET', 'PATCH', 'DELETE'])
@permission_classes([AllowAny])
def menu_item_detail(request, item_id: str):
    """
    GET: Public menu item details (by numeric id or slug).
    PATCH/DELETE: Admin-only update or deletion.
    """
    if request.method in ('PATCH', 'DELETE'):
        denied = _require_admin_for_write(request)
        if denied:
            return denied
        qs = MenuItem.objects.select_related('restaurant').all()
        item = get_object_or_404(qs, pk=int(item_id)) if item_id.isdigit() else get_object_or_404(qs, slug=item_id)
        if request.method == 'DELETE':
            item.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        serializer = MenuItemSerializer(item, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_200_OK)

    qs = MenuItem.objects.select_related('restaurant').filter(
        is_available=True, restaurant__is_active=True
    )
    item = get_object_or_404(qs, pk=int(item_id)) if item_id.isdigit() else get_object_or_404(qs, slug=item_id)
    return Response(MenuItemSerializer(item).data, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def assistant_chat(request):
    """
    POST: Grounded FoodEase AI Assistant chat endpoint powered by Google Gemini.
    """
    serializer = AssistantChatRequestSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user_message = serializer.validated_data['message']

    relevant_items = get_relevant_menu_items(user_message)
    if not relevant_items:
        return Response(
            {
                'reply': 'No restaurants or menu items are currently available in our catalog.',
                'recommendations': [],
            },
            status=status.HTTP_200_OK,
        )

    menu_context = format_menu_context(relevant_items)

    try:
        ai_result = generate_food_assistant_reply(user_message, menu_context)
    except GeminiConfigError:
        return Response(
            {'detail': 'AI assistant is not configured on the server yet.'},
            status=status.HTTP_503_SERVICE_UNAVAILABLE,
        )
    except GeminiServiceError as exc:
        return Response(
            {'detail': str(exc)},
            status=status.HTTP_502_BAD_GATEWAY,
        )

    recommendations = validate_recommended_items(ai_result['recommended_item_ids'])
    return Response(
        {
            'reply': ai_result['reply'],
            'recommendations': recommendations,
        },
        status=status.HTTP_200_OK,
    )

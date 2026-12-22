from decimal import Decimal
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework import serializers
from core.models import MenuItem, Order, OrderItem, Restaurant

User = get_user_model()
DEMO_DELIVERY_FEE = Decimal('60.00')


class UserSerializer(serializers.ModelSerializer):
    """Public user representation (never exposes password)."""

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'is_staff']
        read_only_fields = ['id', 'is_staff']


class RegisterSerializer(serializers.ModelSerializer):
    """Customer registration serializer with password validation."""

    email = serializers.EmailField(required=True)
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'first_name', 'last_name']

    def validate_username(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError('Username is required.')
        if User.objects.filter(username__iexact=cleaned).exists():
            raise serializers.ValidationError('A user with this username already exists.')
        return cleaned

    def validate_email(self, value: str) -> str:
        cleaned = value.strip().lower()
        if User.objects.filter(email__iexact=cleaned).exists():
            raise serializers.ValidationError('A user with this email already exists.')
        return cleaned

    def validate_password(self, value: str) -> str:
        validate_password(value)
        return value

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User.objects.create_user(password=password, **validated_data)
        return user


class LoginSerializer(serializers.Serializer):
    """Customer login serializer."""

    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        username = attrs.get('username', '').strip()
        password = attrs.get('password', '')
        user = authenticate(username=username, password=password)
        if not user:
            raise serializers.ValidationError('Invalid username or password.')
        if not user.is_active:
            raise serializers.ValidationError('This account is inactive.')
        attrs['user'] = user
        return attrs


class OrderItemSerializer(serializers.ModelSerializer):
    """Serializer for OrderItem snapshots (read & validated write input)."""

    class Meta:
        model = OrderItem
        fields = [
            'id',
            'item_id',
            'item_name',
            'unit_price',
            'quantity',
            'subtotal',
        ]
        read_only_fields = ['id', 'subtotal']

    def validate_item_id(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError('item_id cannot be blank.')
        return cleaned

    def validate_item_name(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError('item_name cannot be blank.')
        return cleaned

    def validate_unit_price(self, value: Decimal) -> Decimal:
        if value < Decimal('0.00'):
            raise serializers.ValidationError('unit_price cannot be negative.')
        return value

    def validate_quantity(self, value: int) -> int:
        if value < 1:
            raise serializers.ValidationError('quantity must be at least 1.')
        return value


class OrderSerializer(serializers.ModelSerializer):
    """
    Serializer for creating and reading COD orders.
    Submitted item names and prices are treated as MVP order snapshots.
    Subtotal, delivery_fee, and total are always computed on the server.
    """

    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'customer_name',
            'phone',
            'delivery_address',
            'restaurant_id',
            'restaurant_name',
            'payment_method',
            'status',
            'subtotal',
            'delivery_fee',
            'total',
            'created_at',
            'items',
        ]
        read_only_fields = [
            'id',
            'payment_method',
            'status',
            'subtotal',
            'delivery_fee',
            'total',
            'created_at',
        ]

    def validate_customer_name(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError('customer_name is required.')
        return cleaned

    def validate_phone(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError('phone is required.')
        return cleaned

    def validate_delivery_address(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError('delivery_address is required.')
        return cleaned

    def validate_restaurant_id(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError('restaurant_id is required.')
        return cleaned

    def validate_restaurant_name(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError('restaurant_name is required.')
        return cleaned

    def validate_items(self, value):
        if not value:
            raise serializers.ValidationError('At least one order item is required.')
        return value

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop('items')

        order_subtotal = Decimal('0.00')
        prepared_items = []
        for item in items_data:
            unit_price = item['unit_price']
            quantity = item['quantity']
            item_subtotal = (unit_price * quantity).quantize(Decimal('0.01'))
            order_subtotal += item_subtotal
            prepared_items.append(
                OrderItem(
                    item_id=item['item_id'],
                    item_name=item['item_name'],
                    unit_price=unit_price,
                    quantity=quantity,
                    subtotal=item_subtotal,
                )
            )

        delivery_fee = DEMO_DELIVERY_FEE
        total = (order_subtotal + delivery_fee).quantize(Decimal('0.01'))

        order = Order.objects.create(
            **validated_data,
            payment_method=Order.PAYMENT_COD,
            status=Order.STATUS_PENDING,
            subtotal=order_subtotal,
            delivery_fee=delivery_fee,
            total=total,
        )

        for order_item in prepared_items:
            order_item.order = order
        OrderItem.objects.bulk_create(prepared_items)

        return order


class AdminOrderSerializer(OrderSerializer):
    """Admin-facing order serializer including linked customer username."""

    user_username = serializers.CharField(
        source='user.username', read_only=True, default=None
    )

    class Meta(OrderSerializer.Meta):
        fields = OrderSerializer.Meta.fields + ['user_username']


class AdminOrderStatusSerializer(serializers.Serializer):
    """Serializer for validating admin order status updates."""

    status = serializers.ChoiceField(choices=Order.STATUS_CHOICES)


class RestaurantSerializer(serializers.ModelSerializer):
    """Serializer for Restaurant directory records."""

    class Meta:
        model = Restaurant
        fields = [
            'id',
            'slug',
            'name',
            'description',
            'image',
            'address',
            'cuisine_type',
            'rating',
            'delivery_time',
            'delivery_fee',
            'is_active',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class MenuItemSerializer(serializers.ModelSerializer):
    """Serializer for MenuItem records."""

    restaurant_name = serializers.CharField(source='restaurant.name', read_only=True)
    restaurant_slug = serializers.CharField(source='restaurant.slug', read_only=True)

    class Meta:
        model = MenuItem
        fields = [
            'id',
            'slug',
            'restaurant',
            'restaurant_name',
            'restaurant_slug',
            'name',
            'description',
            'price',
            'image',
            'category',
            'is_available',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'restaurant_name', 'restaurant_slug', 'created_at', 'updated_at']


class AssistantChatRequestSerializer(serializers.Serializer):
    """Serializer for validating AI assistant chat requests."""

    message = serializers.CharField(max_length=500, trim_whitespace=True)

    def validate_message(self, value: str) -> str:
        if not value.strip():
            raise serializers.ValidationError('Message cannot be empty.')
        return value.strip()

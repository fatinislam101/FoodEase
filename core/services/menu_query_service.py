import re
from decimal import Decimal
from django.db.models import Q
from core.models import MenuItem

MAX_CONTEXT_ITEMS = 15
MAX_RECOMMENDATIONS = 5

STOP_WORDS = {
    'i', 'me', 'my', 'we', 'you', 'a', 'an', 'the', 'is', 'are', 'can', 'for',
    'to', 'of', 'in', 'at', 'on', 'with', 'and', 'or', 'what', 'where', 'which',
    'show', 'find', 'get', 'eat', 'food', 'meal', 'dish', 'dishes', 'menu',
    'restaurant', 'restaurants', 'recommend', 'suggest', 'under', 'below',
    'taka', 'bdt', 'tk', 'have', 'want', 'please', 'some', 'any', 'best',
}


def _extract_budget(message: str) -> Decimal | None:
    match = (
        re.search(r'(?:৳|tk|taka|bdt|under|below|within|for|budget)\s*(\d{2,4})', message, re.I)
        or re.search(r'(\d{2,4})\s*(?:৳|tk|taka|bdt)', message, re.I)
    )
    if not match:
        return None
    try:
        val = Decimal(match.group(1))
        return val if val > 0 else None
    except Exception:
        return None


def _extract_keywords(message: str) -> list[str]:
    tokens = re.findall(r'[a-zA-Z\u0980-\u09FF]+', message.lower())
    return [t for t in tokens if len(t) >= 2 and t not in STOP_WORDS][:6]


def get_relevant_menu_items(message: str) -> list[MenuItem]:
    """
    Retrieve a bounded, relevant set of available MenuItem records from MySQL
    based on keywords and budget in the user's message.
    """
    base_qs = MenuItem.objects.select_related('restaurant').filter(
        is_available=True,
        restaurant__is_active=True,
    )

    budget = _extract_budget(message)
    keywords = _extract_keywords(message)

    filtered_qs = base_qs
    if budget is not None:
        filtered_qs = filtered_qs.filter(price__lte=budget)

    if keywords:
        kw_query = Q()
        for kw in keywords:
            kw_query |= (
                Q(name__icontains=kw)
                | Q(category__icontains=kw)
                | Q(description__icontains=kw)
                | Q(restaurant__name__icontains=kw)
                | Q(restaurant__cuisine_type__icontains=kw)
            )
        matched = list(filtered_qs.filter(kw_query)[:MAX_CONTEXT_ITEMS])
        if matched:
            return matched

    # Fallback: return bounded selection (respecting budget if specified)
    items = list(filtered_qs.order_by('-restaurant__rating', 'price')[:MAX_CONTEXT_ITEMS])
    if items:
        return items

    return list(base_qs.order_by('-restaurant__rating', 'price')[:MAX_CONTEXT_ITEMS])


def format_menu_context(items: list[MenuItem]) -> str:
    """Format trusted MySQL menu items into concise context lines for Gemini."""
    lines = []
    for item in items:
        lines.append(
            f'- item_id={item.id} | item_name="{item.name}" | price_bdt={item.price} '
            f'| category="{item.category}" | restaurant_id={item.restaurant_id} '
            f'| restaurant_name="{item.restaurant.name}" '
            f'| cuisine="{item.restaurant.cuisine_type}" '
            f'| delivery_time="{item.restaurant.delivery_time}"'
        )
    return '\n'.join(lines)


def validate_recommended_items(item_ids: list[int]) -> list[dict]:
    """
    Validate Gemini-returned item IDs against actual MySQL MenuItem records.
    Returns serialized recommendation dicts in the requested order.
    """
    if not item_ids:
        return []

    unique_ids = list(dict.fromkeys(item_ids))[:MAX_RECOMMENDATIONS]
    items_by_id = {
        item.id: item
        for item in MenuItem.objects.select_related('restaurant').filter(
            id__in=unique_ids,
            is_available=True,
            restaurant__is_active=True,
        )
    }

    recommendations = []
    for item_id in unique_ids:
        item = items_by_id.get(item_id)
        if not item:
            continue
        recommendations.append(
            {
                'restaurant_id': item.restaurant_id,
                'restaurant_slug': item.restaurant.slug,
                'restaurant_name': item.restaurant.name,
                'item_id': item.id,
                'item_name': item.name,
                'price': f'{item.price:.2f}',
                'image': item.image,
            }
        )
    return recommendations

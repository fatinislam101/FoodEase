from decimal import Decimal
from django.core.management.base import BaseCommand
from core.models import MenuItem, Restaurant

SEED_RESTAURANTS = [
    {
        'slug': 'star-kabab',
        'name': 'Star Kabab & Restaurant',
        'description': 'Classic Dhaka kabab house known for charcoal-grilled skewers and Mughlai dishes.',
        'cuisine_type': 'Kabab, Grill & Mughlai',
        'address': 'Dhanmondi, Dhaka, Bangladesh',
        'rating': Decimal('4.7'),
        'delivery_time': '25–35 min',
        'delivery_fee': Decimal('60.00'),
        'image': 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        'items': [
            {
                'slug': 'star-beef-seekh-kabab',
                'name': 'Beef Seekh Kabab',
                'description': 'Charcoal-grilled minced beef skewers seasoned with traditional spices.',
                'category': 'Kabab',
                'price': Decimal('280.00'),
                'image': 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'star-chicken-reshmi-kabab',
                'name': 'Chicken Reshmi Kabab',
                'description': 'Tender marinated chicken pieces grilled over glowing coals.',
                'category': 'Kabab',
                'price': Decimal('280.00'),
                'image': 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'star-beef-boti-kabab',
                'name': 'Beef Boti Kabab',
                'description': 'Juicy spiced beef cubes roasted to a smoky finish.',
                'category': 'Kabab',
                'price': Decimal('320.00'),
                'image': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'star-chicken-grill',
                'name': 'Chicken Grill',
                'description': 'Quarter spiced roast chicken served with house mint chutney.',
                'category': 'Grill',
                'price': Decimal('350.00'),
                'image': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80',
            },
        ],
    },
    {
        'slug': 'sultans-dine',
        'name': "Sultan's Dine",
        'description': 'Renowned for aromatic basmati kacchi biriyani and traditional Bangladeshi platters.',
        'cuisine_type': 'Kacchi Biriyani & Traditional',
        'address': 'Gulshan 2, Dhaka, Bangladesh',
        'rating': Decimal('4.8'),
        'delivery_time': '30–40 min',
        'delivery_fee': Decimal('60.00'),
        'image': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        'items': [
            {
                'slug': 'sultan-special-kacchi',
                'name': 'Special Kacchi Biriyani',
                'description': 'Slow-cooked aromatic basmati rice layered with tender spiced mutton.',
                'category': 'Kacchi',
                'price': Decimal('450.00'),
                'image': 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'sultan-mutton-tehari',
                'name': 'Mutton Tehari',
                'description': 'Fragrant chinigura rice cooked with mustard oil and spiced mutton.',
                'category': 'Biriyani',
                'price': Decimal('350.00'),
                'image': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'sultan-chicken-roast',
                'name': 'Chicken Roast',
                'description': 'Classic Bangladeshi wedding-style rich and mildly sweet chicken roast.',
                'category': 'Side',
                'price': Decimal('180.00'),
                'image': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'sultan-borhani',
                'name': 'Borhani',
                'description': 'Chilled spiced yogurt drink with mint and roasted cumin.',
                'category': 'Drink',
                'price': Decimal('80.00'),
                'image': 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80',
            },
        ],
    },
    {
        'slug': 'kacchi-bhai',
        'name': 'Kacchi Bhai',
        'description': 'Popular kacchi biriyani kitchen serving saffron-infused basmati platters.',
        'cuisine_type': 'Basmati Kacchi & Roast',
        'address': 'Banani, Dhaka, Bangladesh',
        'rating': Decimal('4.8'),
        'delivery_time': '25–35 min',
        'delivery_fee': Decimal('60.00'),
        'image': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
        'items': [
            {
                'slug': 'kb-basmati-kacchi',
                'name': 'Basmati Kacchi Biriyani',
                'description': 'Long-grain basmati rice steamed with saffron, potatoes, and mutton.',
                'category': 'Kacchi',
                'price': Decimal('450.00'),
                'image': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'kb-mutton-kacchi',
                'name': 'Mutton Kacchi',
                'description': 'Generous portion of signature dum-cooked mutton kacchi.',
                'category': 'Kacchi',
                'price': Decimal('480.00'),
                'image': 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'kb-chicken-roast',
                'name': 'Chicken Roast',
                'description': 'Slow-braised golden chicken roast in a rich spiced gravy.',
                'category': 'Side',
                'price': Decimal('180.00'),
                'image': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'kb-jali-kabab',
                'name': 'Jali Kabab',
                'description': 'Crispy egg-netted minced beef patty, a classic kacchi companion.',
                'category': 'Kabab',
                'price': Decimal('120.00'),
                'image': 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
            },
        ],
    },
    {
        'slug': 'haji-biriyani',
        'name': 'Haji Biriyani',
        'description': 'Historic Old Dhaka style mustard-oil mutton biriyani and beef tehari.',
        'cuisine_type': 'Old Dhaka Mutton Biriyani',
        'address': 'Nazira Bazar, Old Dhaka, Bangladesh',
        'rating': Decimal('4.9'),
        'delivery_time': '30–45 min',
        'delivery_fee': Decimal('60.00'),
        'image': 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
        'items': [
            {
                'slug': 'haji-old-dhaka-biriyani',
                'name': 'Old Dhaka Mutton Biriyani',
                'description': 'Traditional mustard-oil mutton biriyani with aromatic chinigura rice.',
                'category': 'Biriyani',
                'price': Decimal('250.00'),
                'image': 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'haji-beef-tehari',
                'name': 'Beef Tehari',
                'description': 'Old Dhaka style spiced beef cubes folded into fragrant rice.',
                'category': 'Biriyani',
                'price': Decimal('220.00'),
                'image': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'haji-chicken-roast',
                'name': 'Chicken Roast',
                'description': 'Savory spiced chicken roast prepared in traditional ghee.',
                'category': 'Side',
                'price': Decimal('180.00'),
                'image': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'haji-borhani',
                'name': 'Borhani',
                'description': 'Refreshing spiced yogurt drink to pair with biriyani.',
                'category': 'Drink',
                'price': Decimal('70.00'),
                'image': 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80',
            },
        ],
    },
    {
        'slug': 'takeout',
        'name': 'Takeout',
        'description': 'Modern burger joint serving seared beef patties and crispy fries.',
        'cuisine_type': 'Gourmet Burgers & Fries',
        'address': 'Dhanmondi, Dhaka, Bangladesh',
        'rating': Decimal('4.6'),
        'delivery_time': '20–30 min',
        'delivery_fee': Decimal('60.00'),
        'image': 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
        'items': [
            {
                'slug': 'takeout-classic-beef',
                'name': 'Classic Beef Burger',
                'description': 'Grilled beef patty with cheddar, crisp lettuce, and house sauce.',
                'category': 'Burger',
                'price': Decimal('280.00'),
                'image': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'takeout-double-beef-cheese',
                'name': 'Double Beef Cheese Burger',
                'description': 'Two seared beef patties layered with melted cheddar on a toasted bun.',
                'category': 'Burger',
                'price': Decimal('320.00'),
                'image': 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'takeout-chicken-burger',
                'name': 'Chicken Burger',
                'description': 'Crispy seasoned chicken fillet with garlic mayo and pickles.',
                'category': 'Burger',
                'price': Decimal('250.00'),
                'image': 'https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'takeout-french-fries',
                'name': 'French Fries',
                'description': 'Golden crispy potato fries tossed with sea salt.',
                'category': 'Sides',
                'price': Decimal('120.00'),
                'image': 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=700&q=80',
            },
        ],
    },
    {
        'slug': 'chillox',
        'name': 'Chillox',
        'description': 'Youth-favorite smash burger spot with naga wings and loaded fries.',
        'cuisine_type': 'Smash Burgers & Shakes',
        'address': 'Uttara, Dhaka, Bangladesh',
        'rating': Decimal('4.7'),
        'delivery_time': '20–30 min',
        'delivery_fee': Decimal('60.00'),
        'image': 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
        'items': [
            {
                'slug': 'chillox-smoky-bbq',
                'name': 'Smoky BBQ Smash Burger',
                'description': 'Smashed beef patty glazed in smoky barbecue sauce and cheddar.',
                'category': 'Burger',
                'price': Decimal('290.00'),
                'image': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'chillox-naga-drums',
                'name': 'Naga Drums',
                'description': 'Crispy fried chicken drumsticks coated in fiery Bangladeshi naga glaze.',
                'category': 'Sides',
                'price': Decimal('280.00'),
                'image': 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'chillox-chicken-cheese',
                'name': 'Chicken Cheese Burger',
                'description': 'Juicy grilled chicken patty topped with melted cheese and herb mayo.',
                'category': 'Burger',
                'price': Decimal('320.00'),
                'image': 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80',
            },
            {
                'slug': 'chillox-loaded-fries',
                'name': 'Loaded Fries',
                'description': 'Crispy fries drizzled with warm cheese sauce and spiced jalapeños.',
                'category': 'Sides',
                'price': Decimal('220.00'),
                'image': 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=700&q=80',
            },
        ],
    },
]


class Command(BaseCommand):
    help = 'Idempotently seed Bangladeshi demo restaurants and menu items into MySQL.'

    def handle(self, *args, **options):
        restaurant_count = 0
        item_count = 0

        for entry in SEED_RESTAURANTS:
            items = entry['items']
            defaults = {k: v for k, v in entry.items() if k not in ('slug', 'items')}
            restaurant, _ = Restaurant.objects.update_or_create(
                slug=entry['slug'],
                defaults=defaults,
            )
            restaurant_count += 1

            for item in items:
                item_defaults = {k: v for k, v in item.items() if k != 'slug'}
                item_defaults['restaurant'] = restaurant
                MenuItem.objects.update_or_create(
                    slug=item['slug'],
                    defaults=item_defaults,
                )
                item_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f'Seeded {restaurant_count} restaurants and {item_count} menu items.'
            )
        )

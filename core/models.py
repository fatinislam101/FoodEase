from decimal import Decimal
from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Restaurant(models.Model):
    """Restaurant directory entry managed in MySQL."""

    slug = models.SlugField(max_length=64, unique=True)
    name = models.CharField(max_length=150)
    description = models.TextField(blank=True, default='')
    image = models.URLField(max_length=500, blank=True, default='')
    address = models.CharField(max_length=255, blank=True, default='Dhaka, Bangladesh')
    cuisine_type = models.CharField(max_length=120)
    rating = models.DecimalField(
        max_digits=3,
        decimal_places=1,
        default=Decimal('4.5'),
        validators=[MinValueValidator(Decimal('0.0')), MaxValueValidator(Decimal('5.0'))],
    )
    delivery_time = models.CharField(max_length=50, default='25–35 min')
    delivery_fee = models.DecimalField(
        max_digits=8,
        decimal_places=2,
        default=Decimal('60.00'),
        validators=[MinValueValidator(Decimal('0.00'))],
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        constraints = [
            models.CheckConstraint(
                condition=models.Q(rating__gte=Decimal('0.0'))
                & models.Q(rating__lte=Decimal('5.0')),
                name='restaurant_rating_range',
            ),
            models.CheckConstraint(
                condition=models.Q(delivery_fee__gte=Decimal('0.00')),
                name='restaurant_delivery_fee_non_negative',
            ),
        ]

    def __str__(self) -> str:
        return self.name


class MenuItem(models.Model):
    """Menu item belonging to a Restaurant."""

    restaurant = models.ForeignKey(
        Restaurant,
        on_delete=models.CASCADE,
        related_name='menu_items',
    )
    slug = models.SlugField(max_length=80, unique=True)
    name = models.CharField(max_length=150)
    description = models.TextField(blank=True, default='')
    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.00'))],
    )
    image = models.URLField(max_length=500, blank=True, default='')
    category = models.CharField(max_length=80)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['category', 'name']
        constraints = [
            models.CheckConstraint(
                condition=models.Q(price__gte=Decimal('0.00')),
                name='menu_item_price_non_negative',
            ),
        ]

    def __str__(self) -> str:
        return f'{self.name} ({self.restaurant.name})'


class Order(models.Model):
    """Customer food order using Cash on Delivery (COD)."""

    PAYMENT_COD = 'COD'
    PAYMENT_METHOD_CHOICES = [
        (PAYMENT_COD, 'Cash on Delivery'),
    ]

    STATUS_PENDING = 'Pending'
    STATUS_PREPARING = 'Preparing'
    STATUS_OUT_FOR_DELIVERY = 'Out for Delivery'
    STATUS_DELIVERED = 'Delivered'
    STATUS_CHOICES = [
        (STATUS_PENDING, 'Pending'),
        (STATUS_PREPARING, 'Preparing'),
        (STATUS_OUT_FOR_DELIVERY, 'Out for Delivery'),
        (STATUS_DELIVERED, 'Delivered'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='orders',
    )
    customer_name = models.CharField(max_length=120)
    phone = models.CharField(max_length=30)
    delivery_address = models.TextField()
    restaurant_id = models.CharField(max_length=64)
    restaurant_name = models.CharField(max_length=150)
    payment_method = models.CharField(
        max_length=10,
        choices=PAYMENT_METHOD_CHOICES,
        default=PAYMENT_COD,
    )
    status = models.CharField(
        max_length=32,
        choices=STATUS_CHOICES,
        default=STATUS_PENDING,
    )
    subtotal = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.00'))],
    )
    delivery_fee = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=Decimal('60.00'),
        validators=[MinValueValidator(Decimal('0.00'))],
    )
    total = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.00'))],
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        constraints = [
            models.CheckConstraint(
                condition=models.Q(subtotal__gte=Decimal('0.00')),
                name='order_subtotal_non_negative',
            ),
            models.CheckConstraint(
                condition=models.Q(delivery_fee__gte=Decimal('0.00')),
                name='order_delivery_fee_non_negative',
            ),
            models.CheckConstraint(
                condition=models.Q(total__gte=Decimal('0.00')),
                name='order_total_non_negative',
            ),
        ]

    def __str__(self) -> str:
        return f'Order #{self.pk} - {self.customer_name} ({self.restaurant_name})'


class OrderItem(models.Model):
    """MVP snapshot of an ordered menu item belonging to an Order."""

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name='items',
    )
    item_id = models.CharField(max_length=64)
    item_name = models.CharField(max_length=150)
    unit_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.00'))],
    )
    quantity = models.PositiveIntegerField(
        validators=[MinValueValidator(1)],
    )
    subtotal = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.00'))],
    )

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=models.Q(unit_price__gte=Decimal('0.00')),
                name='order_item_unit_price_non_negative',
            ),
            models.CheckConstraint(
                condition=models.Q(quantity__gte=1),
                name='order_item_quantity_positive',
            ),
            models.CheckConstraint(
                condition=models.Q(subtotal__gte=Decimal('0.00')),
                name='order_item_subtotal_non_negative',
            ),
        ]

    def __str__(self) -> str:
        return f'{self.item_name} x{self.quantity}'

from django.db import models
from categories.models import Category

class Product(models.Model):
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name="products"
    )
    name = models.CharField(max_length=150)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    stock = models.PositiveIntegerField()
    image = models.ImageField(upload_to="products/")
    is_available = models.BooleanField(default=True)  # ✅ ADD THIS
    created_at = models.DateTimeField(auto_now_add=True)
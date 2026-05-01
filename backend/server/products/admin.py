from django.contrib import admin
from products.models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "category",
        "price",
        "stock",
        "image_preview",
        "created_at"
    )

    list_filter = ("category",)
    search_fields = ("name",)
    list_editable = ("price", "stock")
    list_per_page = 15
    ordering = ("category",)

    def image_preview(self, obj):
        if obj.image:
            return f'<img src="{obj.image.url}" width="50" height="50" />'
        return "No Image"

    image_preview.allow_tags = True
    image_preview.short_description = "Image"
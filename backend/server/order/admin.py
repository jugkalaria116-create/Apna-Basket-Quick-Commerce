# order/admin.py
from django.contrib import admin
from order.models import Order, Payment , OrderItem

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'city', 'total_amount', 'payment_method', 'created_at')
    search_fields = ('name', 'city', 'phone')
    list_filter = ('city', 'payment_method', 'created_at')


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ('id', 'order', 'payment_method', 'amount', 'status', 'created_at')
    search_fields = ('transaction_id', 'order__name')
    list_filter = ('status', 'payment_method', 'created_at')
    
    
@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'order', 'product_name', 'price', 'quantity')
    search_fields = ('product_name', 'order__name')
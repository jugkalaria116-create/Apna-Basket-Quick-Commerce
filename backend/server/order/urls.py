# order/urls.py
from django.urls import path 
from .views import CreateOrderView, OrdersListView,PaymentSuccessView, create_payment, test_email , order_list , orders_per_day , payment_revenue_per_day , payment_status_chart , payment_method_chart  ,users_joined_per_month  

urlpatterns = [
    path("", CreateOrderView.as_view()),    
    path("payment/", create_payment),           
    path("list/", OrdersListView.as_view()),
    path('order_list/', order_list, name='order-list'),  
    path("payment-success/", PaymentSuccessView.as_view()),
    path('orders-per-day/', orders_per_day, name='orders_per_day'),
    path('payment/revenue/', payment_revenue_per_day),
    path('payment/status/', payment_status_chart),  
    path('payment/method/', payment_method_chart),
    path('users-joined-month/', users_joined_per_month),
    path("test-email/", test_email),
]
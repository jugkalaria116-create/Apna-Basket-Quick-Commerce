from django.urls import path
from .views import product_detail, product_list, search_products, search_suggestions , add_product

urlpatterns = [
    path('', product_list, name='product-list'),
    path("add/", add_product, name="add-product"),
    path('<int:pk>/', product_detail, name='product-detail'),
    path('search/', search_products, name='product-search'),
    path('suggestions/', search_suggestions, name='product-suggestions'),
]
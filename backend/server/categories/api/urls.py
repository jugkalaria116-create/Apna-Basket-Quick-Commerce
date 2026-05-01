from django.urls import path
from .views import add_category, category_list_create , category_detail

urlpatterns = [
    path('', category_list_create, name='category-api'),
    path("add/", add_category , name="add-category-api"),
    path('<int:pk>/', category_detail , name="category-detail-api"), 
]

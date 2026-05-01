from django.urls import path

from accounts.api.views import get_contacts
from .views import RegisterView, LoginView, reset_password , user_list , delete_user , contact_create , forgot_password

urlpatterns = [
    path('', get_contacts, name='get_contacts'),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path("users/", user_list),                # ✅ THIS
    path("users/<int:id>/delete/", delete_user),
    path('contact/', contact_create, name='contact_create'),
    path('forgot-password/', forgot_password , name='forgot_password'),
    path('reset-password/', reset_password, name='reset_password'),
]

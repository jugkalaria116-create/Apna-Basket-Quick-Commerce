from django.contrib import admin
from accounts.models import ContactUS
# Register your models here.

@admin.register(ContactUS)
class ContactAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'subject', 'created_at')
    search_fields = ('name', 'email', 'subject')
    list_filter = ('created_at',)
from rest_framework import serializers
from accounts.models import ContactUS  

class ContactUSSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactUS
        fields = "__all__"
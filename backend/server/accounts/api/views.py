from rest_framework.decorators import api_view
from rest_framework.response import Response
from accounts.models import ContactUS   # ✅ correct
from accounts.api.serializers import ContactUSSerializer

# ✅ GET ALL CONTACTS
@api_view(['GET'])
def get_contacts(request):
    contacts = ContactUS.objects.all().order_by('-created_at')
    serializer = ContactUSSerializer(contacts, many=True)
    return Response(serializer.data)
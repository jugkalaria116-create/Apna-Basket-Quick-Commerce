from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from categories.models import Category
from categories.api.serializers import CategorySerializer


@api_view(['GET'])
@permission_classes([AllowAny])
def category_list_create(request):
    if request.method == 'GET':
        categories = Category.objects.all()
        serializer = CategorySerializer(
            categories,
            many=True,
            context={'request': request}   # 🔥 REQUIRED
        )
        return Response(serializer.data)
 

@api_view(['POST'])
def add_category(request):
    serializer = CategorySerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    print(serializer.errors)  # debug
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)




# ✅ UPDATE + DELETE
@api_view(['PUT', 'DELETE'])
def category_detail(request, pk):
    try:
        category = Category.objects.get(pk=pk)
    except Category.DoesNotExist:
        return Response({"error": "Category not found"}, status=404)

    # ✏️ UPDATE
    if request.method == 'PUT':
        serializer = CategorySerializer(
            category,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        print(serializer.errors)
        return Response(serializer.errors, status=400)

    # ❌ DELETE
    if request.method == 'DELETE':
        category.delete()
        return Response({"message": "Deleted"}, status=204)
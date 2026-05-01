from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from products.models import Product
from products.api.serializers import ProductSerializer
from django.db.models import Q
from rest_framework import status 
# PRODUCT LIST
@api_view(['GET'])
def product_list(request):
    category_id = request.GET.get('category')

    products = Product.objects.all()

    # ✅ Safe filtering
    if category_id and category_id.isdigit():
        products = products.filter(category_id=int(category_id))

    serializer = ProductSerializer(
    products,
    many=True,
    context={'request': request}   # 🔥 REQUIRED
)

    return Response(serializer.data)  # ✅ ALWAYS ARRAY

@api_view(['POST'])
def add_product(request):
    serializer = ProductSerializer(data=request.data)
    
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



# ✅ UPDATE + DELETE PRODUCT
@api_view(['PUT', 'DELETE'])
def product_detail(request, pk):
    try:
        product = Product.objects.get(pk=pk)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)

    # ✏️ UPDATE
    if request.method == 'PUT':
        serializer = ProductSerializer(product, data=request.data, partial=True)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        print(serializer.errors)
        return Response(serializer.errors, status=400)

    # ❌ DELETE
    if request.method == 'DELETE':
        product.delete()
        return Response({"message": "Product deleted"}, status=204)
    
    
# 🔍 MAIN SEARCH
@api_view(['GET'])
@permission_classes([AllowAny])
def search_products(request):

    query = request.GET.get('q', '')

    products = Product.objects.filter(
        Q(name__icontains=query)
    )

    if products.exists():

        serializer = ProductSerializer(
            products,
            many=True,
            context={'request': request}
        )

        return Response({
            "found": True,
            "products": serializer.data,
            "recommendations": []
        })

    else:

        recommendations = Product.objects.all().order_by('?')[:6]

        serializer = ProductSerializer(
            recommendations,
            many=True,
            context={'request': request}
        )

        return Response({
            "found": False,
            "products": [],
            "recommendations": serializer.data
        })


# 🔎 NAVBAR LIVE SUGGESTIONS
@api_view(['GET'])
@permission_classes([AllowAny])
def search_suggestions(request):

    query = request.GET.get('q', '')

    if query == "":
        return Response([])

    products = Product.objects.filter(
        name__icontains=query
    )[:6]

    serializer = ProductSerializer(
        products,
        many=True,  
        context={'request': request}
    )

    return Response(serializer.data)
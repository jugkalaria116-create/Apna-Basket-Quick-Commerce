# order/views.py
from django.http import JsonResponse
from .models import Order, Payment, OrderItem
from order.utils.email import send_order_email
import json
from django.db import transaction
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.authentication import TokenAuthentication
from django.shortcuts import get_object_or_404
from order.serializers import OrderSerializer , PaymentSerializer, OrderItemSerializer
from rest_framework.decorators import api_view
from django.db.models import Count , Sum
from django.db.models.functions import TruncDate
from rest_framework.response import Response
from .models import Order
from django.contrib.auth.models import User
from django.db.models.functions import TruncMonth

@api_view(['GET'])
def users_joined_per_month(request):
    data = (
        User.objects
        .annotate(month=TruncMonth('date_joined'))   
        .values('month')
        .annotate(count=Count('id'))
        .order_by('month')
    )
    return Response(data)

@api_view(['GET'])
def payment_revenue_per_day(request):
    data = (
        Payment.objects
        .filter(status="success")   
        .annotate(date=TruncDate('created_at'))
        .values('date')
        .annotate(total=Sum('amount'))
        .order_by('date')
    )
    return Response(data)

@api_view(['GET'])
def payment_status_chart(request):
    data = (
        Payment.objects
        .values('status')
        .annotate(count=Count('id'))
    )
    return Response(data)

@api_view(['GET'])
def payment_method_chart(request):
    data = (
        Payment.objects
        .values('payment_method')
        .annotate(count=Count('id'))
    )
    return Response(data)

@api_view(['GET'])
def orders_per_day(request):
    data = (
        Order.objects
        .annotate(date=TruncDate('created_at'))
        .values('date')
        .annotate(count=Count('id'))
        .order_by('date')
    )

    return Response(data)

@api_view(['GET'])
def order_list(request):
    orders = Order.objects.all().order_by('-created_at')
    serializer = OrderSerializer(orders, many=True)
    return Response({
        "orders": serializer.data
    })


class PaymentSuccessView(APIView):
    def post(self, request):
        try:
            order_id = request.data.get("order_id")

            if not order_id:
                return Response({"error": "order_id required"}, status=400)

            with transaction.atomic():

                order = Order.objects.get(id=order_id, user=request.user)

                payment, created = Payment.objects.get_or_create(
                    order=order,
                    defaults={
                        "payment_method": order.payment_method,
                        "amount": order.total_amount,
                        "status": "pending"
                    }
                )

                payment.status = "success"
                payment.save()

                # 🔥 IMPORTANT: update order status
                order.status = "paid"   # or "completed"
                order.save()

                # send email (keep AFTER save)
                send_order_email(order, payment)

            return Response({
                "message": "Payment success + Order updated + Email sent",
                "order_id": order.id
            })

        except Exception as e:
            return Response({"error": str(e)}, status=500)

class CreateOrderView(APIView):
    permission_classes = [IsAuthenticated]   # 🔥 MUST ADD

    def post(self, request):
        print("USER:", request.user)  # 🔍 DEBUG

        data = request.data

        order = Order.objects.create(
            user=request.user,   # 🔥 ALWAYS USER
            name=data.get("name"),
            address=data.get("address"),
            email=data.get("email"),
            city=data.get("city"),
            pincode=data.get("pincode"),
            phone=data.get("phone"),
            payment_method=data.get("payment_method"),
            total_amount=float(data.get("total_amount")),
        )

        items = json.loads(data.get("items", "[]"))

        for item in items:
            OrderItem.objects.create(
                order=order,
                product_name=item["name"],
                price=item["price"],
                quantity=item["quantity"],
            )

        return Response({"order_id": order.id})

def create_payment(request):
    if request.method == "POST":
        data = request.POST

        order_id = data.get("order_id")
        payment_method = data.get("payment_method", "cod")
        amount = data.get("amount")

        if not (order_id and amount):
            return JsonResponse({"error": "Order ID and amount are required"}, status=400)

        try:
            order = Order.objects.get(id=order_id)
        except Order.DoesNotExist:
            return JsonResponse({"error": "Order not found"}, status=404)

        payment = Payment.objects.create(
            order=order,
            payment_method=payment_method,
            amount=amount,
            status="success",
        )

        return JsonResponse({
            "message": "Payment successful",
            "transaction_id": str(payment.transaction_id)
        })

    return JsonResponse({"error": "Invalid request"}, status=400)

class OrdersListView(APIView):
    authentication_classes = [TokenAuthentication]   
    permission_classes = [IsAuthenticated]           

    def get(self, request):
        print("LIST USER:", request.user)  # DEBUG

        orders = Order.objects.filter(user=request.user).order_by('-created_at')

        data = []

        for order in orders:
            try:
                payment = Payment.objects.get(order=order)
                payment_data = {
                    "status": payment.status,
                    "transaction_id": str(payment.transaction_id),
                }
            except Payment.DoesNotExist:
                payment_data = None

            items = []
            for item in order.items.all():
                items.append({
                    "name": item.product_name,
                    "price": float(item.price),
                    "quantity": item.quantity
                })

            data.append({
                "id": order.id,
                "name": order.name,
                "city": order.city,
                "phone": order.phone,
                "payment_method": order.payment_method,
                "total_amount": float(order.total_amount),
                "created_at": order.created_at.strftime("%Y-%m-%d"),
                "payment": payment_data,
                "items": items
            })

        return Response({"orders": data})


from django.core.mail import send_mail
from django.conf import settings
from django.http import HttpResponse

def test_email(request):
    send_mail(
        "Test Email",
        "Your Django email setup is working 🎉",
        settings.DEFAULT_FROM_EMAIL,
        ["meetpatadiya980@gmail.com"],
        fail_silently=False,
    )
    return HttpResponse("Email Sent Successfully")
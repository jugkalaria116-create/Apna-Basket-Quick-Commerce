from datetime import timedelta
from django.utils.timezone import now
from django.contrib.auth.models import User
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework import status
from accounts.models import UserProfile, ContactUS, PasswordResetToken
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

class RegisterView(APIView):
    def post(self, request):
        data = request.data

        email = data.get("email").lower()   # 🔥 FIX
        password = data.get("password")
        name = data.get("name")

        if not email or not password or not name:
            return Response({"error": "All fields are required"}, status=400)

        # ✅ Check both username & email
        if User.objects.filter(username=email).exists() or User.objects.filter(email=email).exists():
            return Response({"error": "User already exists"}, status=400)

        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=name
        )

        return Response({"message": "Success"})

class LoginView(APIView):
    def post(self, request):
        from django.contrib.auth import authenticate

        user = authenticate(
            username=request.data['email'],
            password=request.data['password']
        )

        if user:
            token, _ = Token.objects.get_or_create(user=user)

            return Response({
                "token": token.key,
                "email": user.email,
                "username": user.first_name   
            })

        return Response({"error": "Invalid credentials"}, status=401)



# 🔥 GET ALL USERS

def user_list(request):
    users = User.objects.all()

    data = []
    for user in users:
        data.append({
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "full_name": user.get_full_name() or user.username,
            "is_active": user.is_active,
            "date_joined": user.date_joined.isoformat(),
            "last_login": user.last_login.isoformat() if user.last_login else None,
        })

    return JsonResponse(data, safe=False)


# ❌ DELETE USER
@csrf_exempt
def delete_user(request, id):
    if request.method == "DELETE":
        try:
            user = User.objects.get(id=id)
            user.delete()
            return JsonResponse({"message": "User deleted successfully"})
        except User.DoesNotExist:
            return JsonResponse({"error": "User not found"}, status=404)

    return JsonResponse({"error": "Invalid request"}, status=400)



@csrf_exempt
def contact_create(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)

            contact = ContactUS.objects.create(
                name=data.get("name"),
                email=data.get("email"),
                subject=data.get("subject"),
                message=data.get("message")
            )

            return JsonResponse({
                "status": "success",
                "message": "Message sent successfully!"
            })

        except Exception as e:
            return JsonResponse({
                "status": "error",
                "message": str(e)
            }, status=400)

    return JsonResponse({"error": "Invalid request"}, status=405)

# 🔹 FORGOT PASSWORD
@csrf_exempt
def forgot_password(request):
    if request.method == "POST":
        data = json.loads(request.body)
        email = data.get("email")

        try:
            user = User.objects.get(email=email)
            # Delete old tokens
            PasswordResetToken.objects.filter(user=user).delete()
            # Create new token
            reset_token = PasswordResetToken.objects.create(user=user)
            reset_link = f"http://localhost:3000/reset-password/{reset_token.token}"
            print("RESET LINK:", reset_link)  # For testing
        except User.DoesNotExist:
            pass

        return JsonResponse({
            "message": "If this email exists, a reset link has been sent"
        })

    return JsonResponse({"error": "Invalid request"}, status=400)


# 🔹 RESET PASSWORD
@csrf_exempt
def reset_password(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request"}, status=400)

    try:
        data = json.loads(request.body)
        token = data.get("token")
        password = data.get("password")

        if not token or not password:
            return JsonResponse({"error": "Missing token or password"}, status=400)

        try:
            reset_obj = PasswordResetToken.objects.get(token=token)
        except PasswordResetToken.DoesNotExist:
            return JsonResponse({"error": "Invalid or expired token"}, status=400)

        # ✅ Token expiry: 15 minutes
        if now() - reset_obj.created_at > timedelta(minutes=15):
            reset_obj.delete()
            return JsonResponse({"error": "Token expired"}, status=400)

        user = reset_obj.user
        user.set_password(password)
        user.save()

        reset_obj.delete()
        return JsonResponse({"message": "Password reset successful"})

    except Exception as e:
        print("RESET PASSWORD ERROR:", e)
        return JsonResponse({"error": "Server error: " + str(e)}, status=500)
    
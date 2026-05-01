from django.core.mail import send_mail
from django.conf import settings
def send_order_email(order, payment):
    print("INSIDE EMAIL FUNCTION")

    subject = f"Order Confirmation #{order.id}"

    items_text = ""
    for item in order.items.all():
        items_text += f"- {item.product_name} ({item.quantity}) - ₹{item.price}\n"

    message = f"""
Hello {order.name},

Your order has been placed successfully 🎉

Order ID: {order.id}
Transaction ID: {payment.transaction_id}

Products:
{items_text}

Total Amount: ₹{order.total_amount}
Payment Status: {payment.status}

Delivery Address:
{order.address}, {order.city} - {order.pincode}

Thank you for shopping 🛒
"""

    # ✅ FINAL EMAIL LOGIC
    if order.user and order.user.email:
        to_email = order.user.email
    elif order.email:
        to_email = order.email
    else:
        print("ERROR: No email found")
        return False

    send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        [to_email],
        fail_silently=False,
    )

    print("EMAIL SENT TO:", to_email)
    return True
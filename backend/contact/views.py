import logging
import threading
from django.conf import settings
from django.core.mail import EmailMultiAlternatives, get_connection
from django.utils.html import escape
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import ContactMessage
from .serializers import ContactMessageSerializer

logger = logging.getLogger(__name__)


def _build_visitor_email_html(name: str, subject: str, message: str) -> str:
    safe_name = escape(name)
    safe_subject = escape(subject)
    safe_message = escape(message).replace("\n", "<br>")
    return f"""
    <!DOCTYPE html>
    <html>
    <body style="margin:0;padding:0;background-color:#0b0f19;font-family:'Segoe UI',Arial,sans-serif;color:#e2e8f0;">
      <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#111827;border:1px solid #1f2937;border-radius:16px;overflow:hidden;">
              <tr>
                <td style="padding:28px 32px;background:linear-gradient(135deg,#0ea5e9,#6366f1);">
                  <h1 style="margin:0;font-size:22px;color:#ffffff;font-weight:700;">Thank you for reaching out, {safe_name}!</h1>
                  <p style="margin:6px 0 0;font-size:14px;color:#e0e7ff;">Uday Gurav &mdash; Fullstack Developer Portfolio</p>
                </td>
              </tr>
              <tr>
                <td style="padding:28px 32px;">
                  <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#cbd5e1;">
                    Hi {safe_name},
                  </p>
                  <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#cbd5e1;">
                    I have received your message regarding <strong>{safe_subject}</strong>. Thank you for getting in touch! I will review your inquiry and get back to you as soon as possible.
                  </p>
                  <div style="margin:20px 0;padding:16px 20px;background:#0f172a;border-left:4px solid #38bdf8;border-radius:8px;">
                    <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#38bdf8;font-weight:600;">Your Message Summary</p>
                    <p style="margin:0;font-size:14px;line-height:1.6;color:#94a3b8;">{safe_message}</p>
                  </div>
                  <p style="margin:20px 0 0;font-size:14px;line-height:1.6;color:#94a3b8;">
                    Best regards,<br>
                    <strong style="color:#f8fafc;">Uday Gurav</strong><br>
                    Fullstack Developer &bull; Bengaluru, India<br>
                    <a href="mailto:udayagurav@gmail.com" style="color:#38bdf8;text-decoration:none;">udayagurav@gmail.com</a> &bull; +91 7483634412
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
    """


def _build_owner_email_html(name: str, email: str, subject: str, message: str) -> str:
    safe_name = escape(name)
    safe_email = escape(email)
    safe_subject = escape(subject)
    safe_message = escape(message).replace("\n", "<br>")
    return f"""
    <!DOCTYPE html>
    <html>
    <body style="margin:0;padding:0;background-color:#f8fafc;font-family:'Segoe UI',Arial,sans-serif;color:#0f172a;">
      <table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 16px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
              <tr>
                <td style="padding:20px 28px;background:#0f172a;color:#ffffff;">
                  <h2 style="margin:0;font-size:18px;">New Portfolio Contact Inquiry</h2>
                </td>
              </tr>
              <tr>
                <td style="padding:24px 28px;">
                  <p style="margin:0 0 8px;"><strong>Name:</strong> {safe_name}</p>
                  <p style="margin:0 0 8px;"><strong>Email:</strong> <a href="mailto:{safe_email}">{safe_email}</a></p>
                  <p style="margin:0 0 16px;"><strong>Subject:</strong> {safe_subject}</p>
                  <div style="padding:16px;background:#f1f5f9;border-radius:8px;line-height:1.6;">
                    {safe_message}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
    """


def _send_contact_emails(contact_id: int, name: str, recipient_email: str, subject: str, message_body: str):
    """Send confirmation to visitor and notification to owner over a single SMTP connection."""
    try:
        visitor_msg = EmailMultiAlternatives(
            subject=f"Thanks for contacting Uday Gurav — {subject}",
            body=(
                f"Hi {name},\n\n"
                f"Thank you for reaching out regarding '{subject}'. "
                f"I have received your message and will get back to you soon.\n\n"
                f"Your message:\n{message_body}\n\n"
                f"Best regards,\nUday Gurav\nudayagurav@gmail.com"
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[recipient_email],
            reply_to=[settings.EMAIL_HOST_USER],
        )
        visitor_msg.attach_alternative(
            _build_visitor_email_html(name, subject, message_body),
            "text/html",
        )

        owner_email = getattr(settings, "PORTFOLIO_OWNER_EMAIL", settings.EMAIL_HOST_USER)
        owner_msg = EmailMultiAlternatives(
            subject=f"[Portfolio Contact] {subject} — from {name}",
            body=(
                f"New portfolio message:\n\n"
                f"Name: {name}\n"
                f"Email: {recipient_email}\n"
                f"Subject: {subject}\n\n"
                f"Message:\n{message_body}"
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[owner_email],
            reply_to=[recipient_email],
        )
        owner_msg.attach_alternative(
            _build_owner_email_html(name, recipient_email, subject, message_body),
            "text/html",
        )

        with get_connection(fail_silently=False) as connection:
            connection.send_messages([visitor_msg, owner_msg])

        ContactMessage.objects.filter(pk=contact_id).update(email_sent=True)
    except Exception:
        logger.exception("Failed to send contact email via Gmail SMTP")


class ContactCreateView(APIView):
    """
    POST /api/contact/
    Validates contact form submission, persists to DB, and dispatches
    Gmail SMTP emails immediately in the background for fast UX.
    """

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {
                    "success": False,
                    "message": "Please check the form fields and try again.",
                    "errors": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        contact = serializer.save()
        args = (
            contact.id,
            contact.name,
            contact.email,
            contact.subject,
            contact.message,
        )

        if settings.EMAIL_BACKEND == "django.core.mail.backends.locmem.EmailBackend":
            _send_contact_emails(*args)
            contact.refresh_from_db()
        else:
            threading.Thread(
                target=_send_contact_emails,
                args=args,
                daemon=True,
            ).start()

        return Response(
            {
                "success": True,
                "message": f"Message sent! A confirmation email is on its way to {contact.email}.",
                "data": ContactMessageSerializer(contact).data,
            },
            status=status.HTTP_201_CREATED,
        )

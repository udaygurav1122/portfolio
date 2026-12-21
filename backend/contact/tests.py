from django.conf import settings
from django.core import mail
from django.test import TestCase, override_settings
from rest_framework import status
from rest_framework.test import APIClient

from .models import ContactMessage


@override_settings(EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend")
class ContactApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_contact_submission_sends_emails_and_saves_record(self):
        payload = {
            "name": "Aarav Sharma",
            "email": "aarav.sharma@example.com",
            "subject": "Fullstack Developer Role",
            "message": "Hi Uday, we would love to discuss an engineering role with you.",
        }

        response = self.client.post("/api/contact/", payload, format="json")

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data["success"])
        self.assertEqual(ContactMessage.objects.count(), 1)
        saved = ContactMessage.objects.first()
        self.assertTrue(saved.email_sent)

        # Two emails: confirmation to visitor + notification to portfolio owner
        self.assertEqual(len(mail.outbox), 2)
        self.assertEqual(mail.outbox[0].to, ["aarav.sharma@example.com"])
        self.assertEqual(mail.outbox[0].from_email, settings.DEFAULT_FROM_EMAIL)
        self.assertEqual(mail.outbox[1].to, ["udayagurav@gmail.com"])
        self.assertEqual(mail.outbox[1].reply_to, ["aarav.sharma@example.com"])

    def test_contact_validation_rejects_short_message(self):
        payload = {
            "name": "Aarav",
            "email": "aarav@example.com",
            "subject": "Hi",
            "message": "Short",
        }
        response = self.client.post("/api/contact/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(response.data["success"])
        self.assertEqual(ContactMessage.objects.count(), 0)

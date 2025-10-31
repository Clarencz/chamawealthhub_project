import requests
from django.conf import settings
from base64 import b64encode
from datetime import datetime
from .base import MpesaAdapter
from typing import Dict, Any

class DarajaAdapter(MpesaAdapter):
    """Adapter for the Safaricom Daraja API."""
    
    BASE_URL = "https://sandbox.safaricom.co.ke" # Use production URL in production

    def _get_auth_header(self) -> Dict[str, str]:
        """Generates the basic authentication header for token request."""
        key = settings.MPESA_CONSUMER_KEY
        secret = settings.MPESA_CONSUMER_SECRET
        auth_string = f"{key}:{secret}"
        encoded_auth = b64encode(auth_string.encode()).decode('utf-8')
        return {"Authorization": f"Basic {encoded_auth}"}

    def authenticate(self) -> str:
        """Generates an authentication token."""
        url = f"{self.BASE_URL}/oauth/v1/generate?grant_type=client_credentials"
        response = requests.get(url, headers=self._get_auth_header())
        response.raise_for_status()
        return response.json().get('access_token')

    def _generate_password(self) -> str:
        """Generates the M-Pesa password for STK Push."""
        timestamp = datetime.now().strftime('%Y%m%d%H%M%S')
        password_string = f"{settings.MPESA_SHORTCODE}{settings.MPESA_PASSKEY}{timestamp}"
        encoded_password = b64encode(password_string.encode()).decode('utf-8')
        return encoded_password

    def stk_push(self, phone_number: str, amount: float, account_ref: str) -> Dict[str, Any]:
        """Initiates an STK Push transaction (Lipa Na M-Pesa Online)."""
        token = self.authenticate()
        url = f"{self.BASE_URL}/mpesa/stkpush/v1/processrequest"
        
        # Minimal required fields for the skeleton
        payload = {
            "BusinessShortCode": settings.MPESA_SHORTCODE,
            "Password": self._generate_password(),
            "Timestamp": datetime.now().strftime('%Y%m%d%H%M%S'),
            "TransactionType": "CustomerPayBillOnline",
            "Amount": int(amount),
            "PartyA": phone_number,
            "PartyB": settings.MPESA_SHORTCODE,
            "PhoneNumber": phone_number,
            "CallBackURL": "https://your-domain.com/api/v1/mpesa/callback",
            "AccountReference": account_ref,
            "TransactionDesc": "Chama Wealth Hub Payment"
        }

        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json"
        }

        response = requests.post(url, json=payload, headers=headers)
        response.raise_for_status()
        return response.json()

    def b2c_payment(self, phone_number: str, amount: float, remarks: str) -> Dict[str, Any]:
        """Initiates a Business to Customer payment (Placeholder)."""
        return {"status": "placeholder", "message": "B2C payment logic not implemented in skeleton."}

    def register_c2b_url(self, validation_url: str, confirmation_url: str) -> Dict[str, Any]:
        """Registers the C2B validation and confirmation URLs (Placeholder)."""
        return {"status": "placeholder", "message": "C2B registration logic not implemented in skeleton."}


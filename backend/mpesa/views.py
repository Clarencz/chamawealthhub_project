from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .adapters.daraja import DarajaAdapter

class STKPushView(APIView):
    permission_classes = [IsAuthenticated]
    adapter = DarajaAdapter()

    def post(self, request, *args, **kwargs):
        # In a real app, validation and a transaction model would be used
        phone_number = request.data.get('phone_number')
        amount = request.data.get('amount')
        account_ref = request.data.get('account_ref', f"CHAMA-{request.user.id}")

        if not all([phone_number, amount]):
            return Response({"error": "phone_number and amount are required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            response_data = self.adapter.stk_push(phone_number, float(amount), account_ref)
            return Response(response_data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e), "message": "STK Push failed."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class MpesaCallbackView(APIView):
    """
    Placeholder for the M-Pesa C2B and STK Push callback/IPN endpoint.
    This should be a POST endpoint that does NOT require authentication.
    """
    permission_classes = [] # No authentication required

    def post(self, request, *args, **kwargs):
        # In a real app, this would process the M-Pesa payload, validate,
        # update the transaction status in the database, and return a simple
        # success response to M-Pesa.
        data = request.data
        # print("Received M-Pesa Callback:", data) # Log the data
        
        # M-Pesa expects a specific response format for a successful acknowledgment
        return Response({"ResultCode": 0, "ResultDesc": "C2B/STK Push Accepted"}, status=status.HTTP_200_OK)


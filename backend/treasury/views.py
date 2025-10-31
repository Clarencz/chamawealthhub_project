from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from finance.providers.cbk_scraper import CBKScraperAdapter

class TreasuryRatesView(APIView):
    permission_classes = [IsAuthenticated]
    cbk_adapter = CBKScraperAdapter()

    def get(self, request, *args, **kwargs):
        try:
            rates = self.cbk_adapter.get_treasury_bill_rates()
            return Response(rates, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .providers.financialmodelingprep import FinancialModelingPrepAdapter

class StockPriceView(APIView):
    permission_classes = [IsAuthenticated]
    fmp_adapter = FinancialModelingPrepAdapter()

    def get(self, request, ticker, *args, **kwargs):
        try:
            data = self.fmp_adapter.get_stock_price(ticker.upper())
            if "error" in data:
                 return Response(data, status=status.HTTP_404_NOT_FOUND)
            return Response(data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


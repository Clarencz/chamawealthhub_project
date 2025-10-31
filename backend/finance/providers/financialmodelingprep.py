import requests
from django.conf import settings
from .base import FinancialDataAdapter
from typing import Dict, Any, List

class FinancialModelingPrepAdapter(FinancialDataAdapter):
    """Adapter for the Financial Modeling Prep (FMP) API."""
    
    BASE_URL = "https://financialmodelingprep.com/api/v3"
    
    def _get_url(self, endpoint: str, params: Dict[str, Any]) -> str:
        """Constructs the full API URL with the API key."""
        params['apikey'] = settings.FMP_API_KEY
        query_string = requests.compat.urlencode(params)
        return f"{self.BASE_URL}/{endpoint}?{query_string}"

    def get_stock_price(self, ticker: str) -> Dict[str, Any]:
        """Fetches the latest stock price for a given ticker."""
        url = self._get_url(f"quote/{ticker}", {})
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()
        if data and isinstance(data, list):
            return data[0]
        return {"error": "Stock data not found"}

    def get_historical_data(self, ticker: str, start_date: str, end_date: str) -> List[Dict[str, Any]]:
        """Fetches historical price data (minimal implementation)."""
        url = self._get_url(f"historical-price-full/{ticker}", {"from": start_date, "to": end_date})
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()
        return data.get('historical', [])

    def get_forex_rate(self, base_currency: str, target_currency: str) -> float:
        """Fetches the current exchange rate (minimal implementation)."""
        symbol = f"{base_currency}{target_currency}"
        url = self._get_url("fx", {"symbol": symbol})
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()
        if data and isinstance(data, list):
            return data[0].get('price')
        return 0.0


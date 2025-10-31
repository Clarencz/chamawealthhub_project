from abc import ABC, abstractmethod
from typing import Dict, Any, List

class FinancialDataAdapter(ABC):
    """Base class for all financial data providers."""
    
    @abstractmethod
    def get_stock_price(self, ticker: str) -> Dict[str, Any]:
        """Fetches the latest stock price for a given ticker."""
        pass

    @abstractmethod
    def get_historical_data(self, ticker: str, start_date: str, end_date: str) -> List[Dict[str, Any]]:
        """Fetches historical price data."""
        pass
    
    @abstractmethod
    def get_forex_rate(self, base_currency: str, target_currency: str) -> float:
        """Fetches the current exchange rate."""
        pass


from abc import ABC, abstractmethod
from typing import Dict, Any

class MpesaAdapter(ABC):
    """Base class for all MPesa provider adapters (e.g., Daraja)."""
    
    @abstractmethod
    def authenticate(self) -> str:
        """Generates an authentication token."""
        pass

    @abstractmethod
    def stk_push(self, phone_number: str, amount: float, account_ref: str) -> Dict[str, Any]:
        """Initiates an STK Push transaction."""
        pass

    @abstractmethod
    def b2c_payment(self, phone_number: str, amount: float, remarks: str) -> Dict[str, Any]:
        """Initiates a Business to Customer payment."""
        pass

    @abstractmethod
    def register_c2b_url(self, validation_url: str, confirmation_url: str) -> Dict[str, Any]:
        """Registers the C2B validation and confirmation URLs."""
        pass


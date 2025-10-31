from django.urls import path
from .views import TreasuryRatesView

urlpatterns = [
    path('rates/', TreasuryRatesView.as_view(), name='treasury-rates'),
]


from django.urls import path
from .views import StockPriceView

urlpatterns = [
    path('stock-price/<str:ticker>/', StockPriceView.as_view(), name='stock-price'),
    # Add other endpoints for historical data, forex, etc.
]


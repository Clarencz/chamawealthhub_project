"""
chamawealthhub_project URL Configuration
"""
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from django.http import JsonResponse

# Health Check Endpoint
def health_check(request):
    """Simple health check endpoint."""
    return JsonResponse({"status": "ok", "service": "chamawealthhub_backend", "version": "v1"})

# Placeholder for a simple default router for viewsets
router = DefaultRouter()
# router.register(r'users', UserViewSet) # Example

urlpatterns = [
    # Health Check
    path('health/', health_check, name='health_check'),
    
    # Django Admin
    path('admin/', admin.site.urls),
    
    # API Version 1
    path('api/v1/', include([
        # Auth Service
        path('auth/', include('auth_service.urls')),
        # AI Service
        path('ai/', include('ai_service.urls')),
        # Payments/MPesa
        path('payments/', include('payments.urls')),
        path('mpesa/', include('mpesa.urls')),
        # Finance/Treasury
        path('finance/', include('finance.urls')),
        path('treasury/', include('treasury.urls')),
        path('rates/', include('rates.urls')),
        # Other modules
        path('conversations/', include('conversations.urls')),
        path('analytics/', include('analytics.urls')),
        # Include the router for viewsets
        path('', include(router.urls)),
    ])),
]


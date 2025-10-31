from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import UserProfileViewSet

router = DefaultRouter()
router.register(r'profile', UserProfileViewSet, basename='user-profile')

urlpatterns = [
    path('', include(router.urls)),
    # The 'sync' endpoint is available at /auth/profile/sync/
]


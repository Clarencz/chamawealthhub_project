from rest_framework import viewsets, mixins
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.decorators import action
from django.contrib.auth import get_user_model
from .serializers import UserProfileSerializer

User = get_user_model()

class UserProfileViewSet(mixins.RetrieveModelMixin,
                         mixins.UpdateModelMixin,
                         viewsets.GenericViewSet):
    """
    A viewset for viewing and editing user profile.
    """
    queryset = User.objects.all()
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        # Always return the currently authenticated user
        return self.request.user

    @action(detail=False, methods=['get'])
    def sync(self, request):
        """
        Endpoint to sync user profile after successful Firebase authentication.
        The user object is guaranteed to exist by the FirebaseAuthentication class.
        """
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)


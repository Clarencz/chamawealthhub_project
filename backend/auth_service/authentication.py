from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed
from django.contrib.auth import get_user_model
from auth_service.firebase_utils import verify_firebase_token

User = get_user_model()

class FirebaseAuthentication(BaseAuthentication):
    """
    Custom authentication class for Django REST Framework to validate Firebase ID tokens.
    """
    def authenticate(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION')
        if not auth_header:
            return None

        # Expects "Bearer <token>"
        try:
            scheme, token = auth_header.split()
            if scheme.lower() != 'bearer':
                return None
        except ValueError:
            return None

        decoded_token = verify_firebase_token(token)
        if not decoded_token:
            raise AuthenticationFailed('Invalid or expired Firebase ID token.')

        firebase_uid = decoded_token.get('uid')
        email = decoded_token.get('email')
        
        # Sync or create user in Django's database
        try:
            user = User.objects.get(firebase_uid=firebase_uid)
        except User.DoesNotExist:
            # Create a new user if one doesn't exist
            if not email:
                raise AuthenticationFailed('Firebase token does not contain an email.')
            
            user, created = User.objects.get_or_create(
                username=firebase_uid, # Use UID as a unique username
                defaults={
                    'email': email,
                    'first_name': decoded_token.get('name', '').split(' ')[0],
                    'last_name': ' '.join(decoded_token.get('name', '').split(' ')[1:]),
                    'firebase_uid': firebase_uid,
                    'is_active': True,
                }
            )
            # You might want to assign a default role here
            # from .models import Role
            # user.role = Role.objects.get(name='user')
            # user.save()

        return (user, None) # authentication successful, no credential needed


import firebase_admin
from firebase_admin import credentials, auth
from django.conf import settings
import os
import logging

logger = logging.getLogger(__name__)

# Initialize Firebase Admin SDK once
def initialize_firebase():
    """Initializes the Firebase Admin SDK."""
    if not firebase_admin._apps:
        try:
            # Check if a credentials path is provided
            cred_path = settings.FIREBASE_SA_CREDENTIALS_PATH
            if cred_path and os.path.exists(cred_path):
                cred = credentials.Certificate(cred_path)
            else:
                # Fallback for environments where credentials might be set via environment variables
                # or for testing (though not recommended for production)
                logger.warning("FIREBASE_SA_CREDENTIALS_PATH not found or not set. Relying on environment variables.")
                cred = credentials.ApplicationDefault()
            
            firebase_admin.initialize_app(cred)
            logger.info("Firebase Admin SDK initialized successfully.")
        except Exception as e:
            logger.error(f"Error initializing Firebase Admin SDK: {e}")
            # In a real application, you might want to raise an exception here
            # to prevent the server from starting without proper auth.

def verify_firebase_token(id_token):
    """Verifies the Firebase ID token and returns the decoded token."""
    initialize_firebase()
    try:
        # Check if the token is valid and not revoked
        decoded_token = auth.verify_id_token(id_token)
        return decoded_token
    except Exception as e:
        logger.error(f"Firebase token verification failed: {e}")
        return None


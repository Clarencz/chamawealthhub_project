from django.contrib.auth.models import AbstractUser
from django.db import models

class Role(models.Model):
    """Defines user roles for Role-Based Access Control (RBAC)."""
    name = models.CharField(max_length=50, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name

class User(AbstractUser):
    """Custom User model to sync with Firebase profile and include RBAC."""
    firebase_uid = models.CharField(max_length=128, unique=True, null=True, blank=True)
    role = models.ForeignKey(Role, on_delete=models.SET_NULL, null=True, blank=True)

    # Additional user profile fields can be added here
    phone_number = models.CharField(max_length=20, blank=True)
    
    class Meta:
        # Use the default table name for AbstractUser to avoid migration issues
        pass

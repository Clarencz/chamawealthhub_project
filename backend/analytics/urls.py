from django.urls import path\nfrom .views import PlaceholderView\n\nurlpatterns = [\n    path('', PlaceholderView.as_view(), name='analytics-placeholder'),\n]

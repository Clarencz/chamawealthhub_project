from django.urls import path
from .views import LLMGenerateView

urlpatterns = [
    path('generate/', LLMGenerateView.as_view(), name='llm-generate'),
    # path('templates/', TemplateListView.as_view(), name='prompt-templates'),
]


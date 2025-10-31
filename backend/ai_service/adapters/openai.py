from openai import OpenAI
from django.conf import settings
from .base import LLMAdapter
from typing import Dict, Any, Generator

class OpenAIAdapter(LLMAdapter):
    """Adapter for the OpenAI LLM provider."""
    
    provider_name = "openai"
    
    def __init__(self):
        # Initialize the OpenAI client. Assumes OPENAI_API_KEY is in settings.
        self.client = OpenAI(api_key=settings.OPENAI_API_KEY)

    def _format_response(self, response: Any) -> Dict[str, Any]:
        """Formats the OpenAI response into a standardized envelope."""
        # This is a minimal example. A full implementation would handle different models and response types.
        if hasattr(response, 'choices') and response.choices:
            content = response.choices[0].message.content
            return {
                "provider": self.provider_name,
                "model": response.model,
                "text": content,
                "usage": dict(response.usage) if hasattr(response, 'usage') else {},
            }
        return {"provider": self.provider_name, "model": "unknown", "text": "", "usage": {}}

    def generate(self, prompt: str, model: str = "gpt-4o-mini", **kwargs) -> Dict[str, Any]:
        """Generates a response using the OpenAI Chat API."""
        messages = [{"role": "user", "content": prompt}]
        
        try:
            response = self.client.chat.completions.create(
                model=model,
                messages=messages,
                **kwargs
            )
            return self._format_response(response)
        except Exception as e:
            return {
                "provider": self.provider_name,
                "error": str(e),
                "text": None
            }

    def stream_generate(self, prompt: str, model: str = "gpt-4o-mini", **kwargs) -> Generator[Dict[str, Any], None, None]:
        """Streams a response using the OpenAI Chat API."""
        messages = [{"role": "user", "content": prompt}]
        
        try:
            stream = self.client.chat.completions.create(
                model=model,
                messages=messages,
                stream=True,
                **kwargs
            )
            
            for chunk in stream:
                content = chunk.choices[0].delta.content
                if content:
                    yield {
                        "provider": self.provider_name,
                        "model": model,
                        "chunk": content,
                        "is_end": False
                    }
            
            yield {
                "provider": self.provider_name,
                "model": model,
                "chunk": "",
                "is_end": True
            }

        except Exception as e:
            yield {
                "provider": self.provider_name,
                "error": str(e),
                "is_end": True
            }


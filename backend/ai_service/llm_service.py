from typing import Dict, Type
from .adapters.base import LLMAdapter
from .adapters.openai import OpenAIAdapter

class LLMAdapterRegistry:
    """Manages the registration and retrieval of LLM adapters."""
    
    def __init__(self):
        self._adapters: Dict[str, Type[LLMAdapter]] = {}
        self.register_adapter(OpenAIAdapter)
        # Register other adapters here:
        # self.register_adapter(GeminiAdapter)
        # self.register_adapter(ClaudeAdapter)

    def register_adapter(self, adapter_class: Type[LLMAdapter]):
        """Registers an LLM adapter class."""
        provider_name = adapter_class.provider_name
        if provider_name in self._adapters:
            raise ValueError(f"Adapter for provider '{provider_name}' already registered.")
        self._adapters[provider_name] = adapter_class

    def get_adapter(self, provider_name: str) -> LLMAdapter:
        """Instantiates and returns the adapter for the given provider name."""
        adapter_class = self._adapters.get(provider_name)
        if not adapter_class:
            raise ValueError(f"No adapter found for provider: {provider_name}")
        return adapter_class()

# Global instance of the registry
llm_registry = LLMAdapterRegistry()

class LLMService:
    """
    Central service for interacting with all LLM providers via the registry.
    Handles default provider selection, retry logic (skeleton), etc.
    """
    DEFAULT_PROVIDER = "openai"

    def get_adapter(self, provider: str = None) -> LLMAdapter:
        """Get the specified or default LLM adapter."""
        provider = provider or self.DEFAULT_PROVIDER
        return llm_registry.get_adapter(provider)
    
    def generate(self, prompt: str, provider: str = None, **kwargs) -> Dict[str, Any]:
        """Generates a response using the selected provider."""
        adapter = self.get_adapter(provider)
        # Add retry/backoff logic here in a full implementation
        return adapter.generate(prompt, **kwargs)

    def stream_generate(self, prompt: str, provider: str = None, **kwargs) -> Generator[Dict[str, Any], None, None]:
        """Streams a response using the selected provider."""
        adapter = self.get_adapter(provider)
        # Add retry/backoff logic here in a full implementation
        yield from adapter.stream_generate(prompt, **kwargs)

# Global instance of the service
llm_service = LLMService()


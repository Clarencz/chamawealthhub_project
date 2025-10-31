from abc import ABC, abstractmethod
from typing import Dict, Any, Generator

class LLMAdapter(ABC):
    """Base class for all LLM provider adapters."""
    
    @abstractmethod
    def generate(self, prompt: str, **kwargs) -> Dict[str, Any]:
        """
        Generates a response from the LLM.
        
        :param prompt: The input prompt.
        :param kwargs: Additional generation parameters.
        :return: A standardized response dictionary.
        """
        pass

    @abstractmethod
    def stream_generate(self, prompt: str, **kwargs) -> Generator[Dict[str, Any], None, None]:
        """
        Generates a response from the LLM in a streaming fashion.
        
        :param prompt: The input prompt.
        :param kwargs: Additional generation parameters.
        :return: A generator yielding standardized response chunks.
        """
        pass

    @property
    @abstractmethod
    def provider_name(self) -> str:
        """Returns the name of the LLM provider."""
        pass


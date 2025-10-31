from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from django.http import StreamingHttpResponse
from .llm_service import llm_service
import json

class LLMGenerateView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        prompt = request.data.get('prompt')
        provider = request.data.get('provider')
        
        if not prompt:
            return Response({"error": "Prompt is required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            # Check for streaming request header
            if request.data.get('stream', False):
                return self._stream_response(prompt, provider)
            else:
                response_data = llm_service.generate(prompt, provider)
                return Response(response_data)

        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({"error": f"An unexpected error occurred: {e}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def _stream_response(self, prompt, provider):
        """Helper to return a streaming response."""
        
        def event_stream():
            for chunk in llm_service.stream_generate(prompt, provider):
                # Format chunk as Server-Sent Events (SSE) data
                yield f"data: {json.dumps(chunk)}\n\n"
        
        # Use StreamingHttpResponse for SSE
        return StreamingHttpResponse(event_stream(), content_type='text/event-stream')


from django.shortcuts import render
import requests
from urllib.parse import quote
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated
import logging

logger = logging.getLogger(__name__)


class RecommendView(APIView):
    """
    API endpoint for getting AI recommendations.
    Requires authentication via token.
    """
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        query = request.data.get("query")
        if not query:
            return Response({"error": "Please type something!"}, status=400)

        try:
            encoded_prompt = quote(query)
            wrapper_user_id = 48
            url = f"https://skillcaptain.app/unicorn/p/llm/openai?userId={wrapper_user_id}&prompt={encoded_prompt}"

            response = requests.get(url, timeout=10)
            
            if response.status_code != 200:
                logger.error(f"External API error: {response.status_code}")
                return Response({"error": "Failed to get recommendations"}, status=500)
            
            result = response.text.strip()
            
            # Log successful recommendation for the user
            logger.info(f"User {request.user.username} requested: {query[:50]}")

            return Response({"recommendations": result})
            
        except requests.Timeout:
            logger.error(f"Timeout calling LLM API for query: {query}")
            return Response({"error": "Request timeout. Please try again."}, status=504)
            
        except Exception as e:
            logger.error(f"Error in RecommendView: {str(e)}")
            return Response({"error": "Something went wrong!"}, status=500)
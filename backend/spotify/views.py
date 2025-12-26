from django.shortcuts import redirect
from .credentials import REDIRECT_URI, CLIENT_SECRET, CLIENT_ID
from rest_framework.views import APIView
from requests import Request, post
from rest_framework import status
from rest_framework.response import Response
from .util import (
    update_or_create_user_tokens,
    is_spotify_authenticated,
)
from api.models import Room


class SpotifyAuthURL(APIView):
    def get(self, request, format=None):
        scopes = (
            'user-read-playback-state '
            'user-modify-playback-state '
            'user-read-currently-playing'
        )

        url = Request(
            'GET',
            'https://accounts.spotify.com/authorize',
            params={
                'scope': scopes,
                'response_type': 'code',
                'redirect_uri': REDIRECT_URI,
                'client_id': CLIENT_ID
            }
        ).prepare().url

        return Response({'url': url}, status=status.HTTP_200_OK)


def spotify_callback(request, format=None):
    # 🔑 ENSURE SESSION EXISTS
    if not request.session.exists(request.session.session_key):
        request.session.create()

    code = request.GET.get('code')

    response = post(
        'https://accounts.spotify.com/api/token',
        data={
            'grant_type': 'authorization_code',
            'code': code,
            'redirect_uri': REDIRECT_URI,
            'client_id': CLIENT_ID,
            'client_secret': CLIENT_SECRET
        }
    ).json()

    update_or_create_user_tokens(
        request.session.session_key,
        response.get('access_token'),
        response.get('token_type'),
        response.get('expires_in'),
        response.get('refresh_token')
    )

    # ✅ REDIRECT BACK TO FRONTEND ROOT
    return redirect('frontend_r:')


class IsAuthenticated(APIView):
    def get(self, request, format=None):
        # 🔑 ENSURE SESSION EXISTS
        if not request.session.exists(request.session.session_key):
            request.session.create()

        is_authenticated = is_spotify_authenticated(
            request.session.session_key
        )
        return Response({'status': is_authenticated}, status=status.HTTP_200_OK)

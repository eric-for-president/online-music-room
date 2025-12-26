from .models import SpotifyToken
from django.utils import timezone
from datetime import timedelta
from .credentials import CLIENT_ID, CLIENT_SECRET
from requests import post, put, get

BASE_URL = "https://api.spotify.com/v1/me/"


def get_user_tokens(session_id):
    if not session_id:
        return None
    return SpotifyToken.objects.filter(user=session_id).first()


def update_or_create_user_tokens(session_id, access_token, token_type, expires_in, refresh_token):
    expires_in = timezone.now() + timedelta(seconds=expires_in)
    tokens = get_user_tokens(session_id)

    if tokens:
        tokens.access_token = access_token
        tokens.refresh_token = refresh_token
        tokens.expires_in = expires_in
        tokens.token_type = token_type
        tokens.save()
    else:
        SpotifyToken.objects.create(
            user=session_id,
            access_token=access_token,
            refresh_token=refresh_token,
            token_type=token_type,
            expires_in=expires_in
        )


def is_spotify_authenticated(session_id):
    tokens = get_user_tokens(session_id)
    if not tokens:
        return False

    if tokens.expires_in <= timezone.now():
        refresh_spotify_token(session_id)

    return tokens.access_token is not None


def refresh_spotify_token(session_id):
    tokens = get_user_tokens(session_id)
    if not tokens:
        return

    response = post(
        'https://accounts.spotify.com/api/token',
        data={
            'grant_type': 'refresh_token',
            'refresh_token': tokens.refresh_token,
            'client_id': CLIENT_ID,
            'client_secret': CLIENT_SECRET
        }
    ).json()

    update_or_create_user_tokens(
        session_id,
        response.get('access_token'),
        response.get('token_type'),
        response.get('expires_in'),
        response.get('refresh_token')
    )


def execute_spotify_api_call(session_id, endpoint, method='GET', body=None):
    tokens = get_user_tokens(session_id)
    if not tokens:
        return {'Error': 'User is not authenticated'}

    headers = {
        'Authorization': f"Bearer {tokens.access_token}",
        'Content-Type': 'application/json'
    }

    if method == 'GET':
        response = get(BASE_URL + endpoint, headers=headers)
    elif method == 'POST':
        response = post(BASE_URL + endpoint, headers=headers, json=body)
    elif method == 'PUT':
        response = put(BASE_URL + endpoint, headers=headers, json=body)
    else:
        return {'Error': 'Invalid HTTP method'}

    return response.json()

from django.urls import path
from .views import SpotifyAuthURL, spotify_callback, IsAuthenticated

urlpatterns = [
    path('get-auth-url', SpotifyAuthURL.as_view(), name='get-auth-url'),
    path('redirect', spotify_callback, name='spotify-callback'),
    path('is-authenticated', IsAuthenticated.as_view(), name='is-authenticated'),
]

from django.urls import path
from . import views
from .views import RoomView

urlpatterns = [
    path('room', RoomView.as_view(), name='main'),
    path('create-room', views.CreateRoomView.as_view(), name='create-room'),
    path('room/<str:roomCode>',views.RoomView.as_view(), name='room'),
    path('get-room', views.GetRoom.as_view(), name='get-room'),
    path('join-room', views.JoinRoom.as_view(), name='join-room'),
    path('user-in-room', views.UserInRoom.as_view(), name='user-in-room'),
    path('leave-room', views.LeaveRoom.as_view(), name='leave-room'),
    path('update-room', views.UpdateRoom.as_view(), name='update-room'),
]
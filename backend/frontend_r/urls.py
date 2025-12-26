from django.urls import path
from . import views
app_name = 'frontend_r'
urlpatterns=[
    path('', views.index, name=''),
    path('join',views.index, name='join'),
    path("create",views.index, name='create'),
    path('room/<str:room_code>', views.index, name='room')

]
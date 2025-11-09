from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

router = DefaultRouter()
router.register(r'farms', views.FarmDataViewSet, basename='farm')

urlpatterns = [
    # Health check
    path('health/', views.health_check, name='health-check'),

    # Authentication
    path('register/', views.register_view, name='register'),
    path('login/', views.login_view, name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    path('profile/', views.profile_view, name='profile'),

    # Crop & Fertilizer
    path('predict-crop/', views.predict_crop, name='predict-crop'),
    path('fertilizer-advice/', views.fertilizer_advice, name='fertilizer-advice'),

    # Weather
    path('weather/', views.weather_data, name='weather'),

    # History
    path('history/', views.history_view, name='history'),

    # Chatbot
    path('chatbot/', views.chatbot_view, name='chatbot'),
    path('chat-history/', views.chat_history_view, name='chat-history'),

    # Router URLs
    path('', include(router.urls)),
]


from rest_framework import viewsets, status, generics
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.conf import settings
import requests

from .models import (
    FarmerProfile, FarmData, CropRecommendation,
    FertilizerRecommendation, WeatherData, ChatHistory
)
from .serializers import (
    UserSerializer, FarmerProfileSerializer, RegisterSerializer,
    FarmDataSerializer, CropRecommendationSerializer, CropPredictionInputSerializer,
    FertilizerRecommendationSerializer, FertilizerInputSerializer,
    WeatherDataSerializer, ChatInputSerializer, ChatHistorySerializer
)


@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    """Register a new farmer"""
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()

        # Generate tokens
        refresh = RefreshToken.for_user(user)

        return Response({
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            },
            'message': 'Registration successful'
        }, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """Login farmer"""
    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response(
            {'error': 'Username and password are required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    user = authenticate(username=username, password=password)

    if user:
        refresh = RefreshToken.for_user(user)

        return Response({
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            },
            'message': 'Login successful'
        })

    return Response(
        {'error': 'Invalid credentials'},
        status=status.HTTP_401_UNAUTHORIZED
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile_view(request):
    """Get farmer profile"""
    try:
        profile = request.user.farmer_profile
        serializer = FarmerProfileSerializer(profile)
        return Response(serializer.data)
    except FarmerProfile.DoesNotExist:
        return Response(
            {'error': 'Profile not found'},
            status=status.HTTP_404_NOT_FOUND
        )


class FarmDataViewSet(viewsets.ModelViewSet):
    """ViewSet for Farm Data"""
    serializer_class = FarmDataSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return FarmData.objects.filter(farmer=self.request.user)

    def perform_create(self, serializer):
        serializer.save(farmer=self.request.user)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def predict_crop(request):
    """Predict best crops based on soil and weather data"""
    input_serializer = CropPredictionInputSerializer(data=request.data)

    if not input_serializer.is_valid():
        return Response(input_serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    data = input_serializer.validated_data

    try:
        # Lazy import to avoid heavy ML deps at module import time
        from ml_models.crop_predictor import CropPredictor

        predictor = CropPredictor()
        predictions = predictor.predict(
            nitrogen=data['nitrogen'],
            phosphorus=data['phosphorus'],
            potassium=data['potassium'],
            ph=data['ph'],
            temperature=data['temperature'],
            humidity=data['humidity'],
            rainfall=data['rainfall']
        )

        # Save recommendation
        recommendation = CropRecommendation.objects.create(
            farmer=request.user,
            nitrogen=data['nitrogen'],
            phosphorus=data['phosphorus'],
            potassium=data['potassium'],
            ph=data['ph'],
            temperature=data['temperature'],
            humidity=data['humidity'],
            rainfall=data['rainfall'],
            recommended_crop_1=predictions['crop_1'],
            recommended_crop_2=predictions['crop_2'],
            recommended_crop_3=predictions['crop_3'],
            confidence_score=predictions['confidence']
        )

        return Response({
            'recommendations': predictions,
            'id': recommendation.id,
            'message': 'Crop recommendation generated successfully'
        })

    except Exception as e:
        return Response(
            {'error': f'Prediction failed: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def fertilizer_advice(request):
    """Get fertilizer recommendations"""
    input_serializer = FertilizerInputSerializer(data=request.data)

    if not input_serializer.is_valid():
        return Response(input_serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    data = input_serializer.validated_data

    try:
        from ml_models.fertilizer_advisor import FertilizerAdvisor

        advisor = FertilizerAdvisor()
        advice = advisor.recommend(
            crop_type=data['crop_type'],
            nitrogen=data['nitrogen'],
            phosphorus=data['phosphorus'],
            potassium=data['potassium']
        )

        # Save recommendation
        recommendation = FertilizerRecommendation.objects.create(
            farmer=request.user,
            crop_type=data['crop_type'],
            nitrogen=data['nitrogen'],
            phosphorus=data['phosphorus'],
            potassium=data['potassium'],
            fertilizer_type=advice['fertilizer_type'],
            quantity=advice['quantity'],
            application_method=advice['application_method']
        )

        return Response({
            'advice': advice,
            'id': recommendation.id,
            'message': 'Fertilizer recommendation generated successfully'
        })

    except Exception as e:
        return Response(
            {'error': f'Recommendation failed: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
@permission_classes([AllowAny])
def weather_data(request):
    """Get weather data for a location"""
    latitude = request.query_params.get('lat')
    longitude = request.query_params.get('lon')
    location = request.query_params.get('location', 'Delhi')

    if not settings.OPENWEATHER_API_KEY:
        return Response(
            {'error': 'OpenWeather API key not configured'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

    try:
        # Fetch from OpenWeatherMap API
        if latitude and longitude:
            url = f"https://api.openweathermap.org/data/2.5/weather?lat={latitude}&lon={longitude}&appid={settings.OPENWEATHER_API_KEY}&units=metric"
        else:
            url = f"https://api.openweathermap.org/data/2.5/weather?q={location}&appid={settings.OPENWEATHER_API_KEY}&units=metric"

        response = requests.get(url, timeout=10)

        if response.status_code == 200:
            data = response.json()

            # Save to database
            weather = WeatherData.objects.create(
                location=data['name'],
                latitude=data['coord']['lat'],
                longitude=data['coord']['lon'],
                temperature=data['main']['temp'],
                humidity=data['main']['humidity'],
                pressure=data['main']['pressure'],
                wind_speed=data['wind']['speed'],
                weather_description=data['weather'][0]['description']
            )

            return Response({
                'location': data['name'],
                'temperature': data['main']['temp'],
                'humidity': data['main']['humidity'],
                'pressure': data['main']['pressure'],
                'wind_speed': data['wind']['speed'],
                'description': data['weather'][0]['description'],
                'icon': data['weather'][0]['icon']
            })
        else:
            return Response(
                {'error': 'Failed to fetch weather data'},
                status=status.HTTP_400_BAD_REQUEST
            )

    except Exception as e:
        return Response(
            {'error': f'Weather fetch failed: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def history_view(request):
    """Get user's recommendation history"""
    history_type = request.query_params.get('type', 'crop')

    if history_type == 'crop':
        recommendations = CropRecommendation.objects.filter(farmer=request.user)[:10]
        serializer = CropRecommendationSerializer(recommendations, many=True)
    elif history_type == 'fertilizer':
        recommendations = FertilizerRecommendation.objects.filter(farmer=request.user)[:10]
        serializer = FertilizerRecommendationSerializer(recommendations, many=True)
    else:
        return Response({'error': 'Invalid history type'}, status=status.HTTP_400_BAD_REQUEST)

    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def chatbot_view(request):
    """Chatbot interaction endpoint"""
    input_serializer = ChatInputSerializer(data=request.data)

    if not input_serializer.is_valid():
        return Response(input_serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    message = input_serializer.validated_data['message']

    try:
        from ml_models.chatbot import AgriChatbot

        chatbot = AgriChatbot()
        response_text = chatbot.get_response(message)

        # Save chat history
        chat = ChatHistory.objects.create(
            farmer=request.user,
            message=message,
            response=response_text
        )

        return Response({
            'message': message,
            'response': response_text,
            'timestamp': chat.created_at
        })

    except Exception as e:
        return Response(
            {'error': f'Chatbot error: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def chat_history_view(request):
    """Get chat history"""
    history = ChatHistory.objects.filter(farmer=request.user)[:20]
    serializer = ChatHistorySerializer(history, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([AllowAny])
def health_check(request):
    """API health check"""
    return Response({
        'status': 'healthy',
        'message': 'Smart AgriAdvisor API is running'
    })


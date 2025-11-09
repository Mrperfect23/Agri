from rest_framework import serializers
from django.contrib.auth.models import User
from .models import (
    FarmerProfile, FarmData, CropRecommendation,
    FertilizerRecommendation, WeatherData, ChatHistory
)


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model"""
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']
        read_only_fields = ['id']


class FarmerProfileSerializer(serializers.ModelSerializer):
    """Serializer for Farmer Profile"""
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = FarmerProfile
        fields = '__all__'


class RegisterSerializer(serializers.ModelSerializer):
    """Serializer for user registration"""
    password = serializers.CharField(write_only=True, min_length=6)
    phone = serializers.CharField(required=False, allow_blank=True)
    location = serializers.CharField(required=False, allow_blank=True)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'first_name', 'last_name', 'phone', 'location']
    
    def create(self, validated_data):
        phone = validated_data.pop('phone', '')
        location = validated_data.pop('location', '')
        
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', '')
        )
        
        # Create farmer profile
        FarmerProfile.objects.create(
            user=user,
            phone=phone,
            location=location
        )
        
        return user


class FarmDataSerializer(serializers.ModelSerializer):
    """Serializer for Farm Data"""
    farmer_name = serializers.CharField(source='farmer.username', read_only=True)
    
    class Meta:
        model = FarmData
        fields = '__all__'
        read_only_fields = ['farmer', 'created_at', 'updated_at']


class CropRecommendationSerializer(serializers.ModelSerializer):
    """Serializer for Crop Recommendations"""
    farmer_name = serializers.CharField(source='farmer.username', read_only=True)
    
    class Meta:
        model = CropRecommendation
        fields = '__all__'
        read_only_fields = ['farmer', 'created_at']


class CropPredictionInputSerializer(serializers.Serializer):
    """Input serializer for crop prediction"""
    nitrogen = serializers.FloatField(min_value=0, max_value=200)
    phosphorus = serializers.FloatField(min_value=0, max_value=200)
    potassium = serializers.FloatField(min_value=0, max_value=200)
    ph = serializers.FloatField(min_value=0, max_value=14)
    temperature = serializers.FloatField(min_value=-10, max_value=50)
    humidity = serializers.FloatField(min_value=0, max_value=100)
    rainfall = serializers.FloatField(min_value=0, max_value=3000)


class FertilizerRecommendationSerializer(serializers.ModelSerializer):
    """Serializer for Fertilizer Recommendations"""
    farmer_name = serializers.CharField(source='farmer.username', read_only=True)
    
    class Meta:
        model = FertilizerRecommendation
        fields = '__all__'
        read_only_fields = ['farmer', 'created_at']


class FertilizerInputSerializer(serializers.Serializer):
    """Input serializer for fertilizer recommendation"""
    crop_type = serializers.CharField(max_length=100)
    nitrogen = serializers.FloatField(min_value=0)
    phosphorus = serializers.FloatField(min_value=0)
    potassium = serializers.FloatField(min_value=0)


class WeatherDataSerializer(serializers.ModelSerializer):
    """Serializer for Weather Data"""
    class Meta:
        model = WeatherData
        fields = '__all__'


class ChatInputSerializer(serializers.Serializer):
    """Input serializer for chatbot"""
    message = serializers.CharField(max_length=1000)


class ChatHistorySerializer(serializers.ModelSerializer):
    """Serializer for Chat History"""
    class Meta:
        model = ChatHistory
        fields = '__all__'
        read_only_fields = ['farmer', 'created_at']

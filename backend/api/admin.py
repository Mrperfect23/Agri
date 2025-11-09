from django.contrib import admin
from .models import (
    FarmerProfile, FarmData, CropRecommendation,
    FertilizerRecommendation, WeatherData, ChatHistory
)


@admin.register(FarmerProfile)
class FarmerProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'phone', 'location', 'language_preference', 'created_at']
    list_filter = ['language_preference', 'created_at']
    search_fields = ['user__username', 'phone', 'location']


@admin.register(FarmData)
class FarmDataAdmin(admin.ModelAdmin):
    list_display = ['farm_name', 'farmer', 'area_acres', 'nitrogen', 'phosphorus', 'potassium', 'ph', 'created_at']
    list_filter = ['created_at', 'soil_type']
    search_fields = ['farm_name', 'farmer__username']


@admin.register(CropRecommendation)
class CropRecommendationAdmin(admin.ModelAdmin):
    list_display = ['farmer', 'recommended_crop_1', 'recommended_crop_2', 'recommended_crop_3', 'confidence_score', 'created_at']
    list_filter = ['created_at', 'recommended_crop_1']
    search_fields = ['farmer__username', 'recommended_crop_1']


@admin.register(FertilizerRecommendation)
class FertilizerRecommendationAdmin(admin.ModelAdmin):
    list_display = ['farmer', 'crop_type', 'fertilizer_type', 'quantity', 'created_at']
    list_filter = ['created_at', 'crop_type']
    search_fields = ['farmer__username', 'crop_type', 'fertilizer_type']


@admin.register(WeatherData)
class WeatherDataAdmin(admin.ModelAdmin):
    list_display = ['location', 'temperature', 'humidity', 'weather_description', 'fetched_at']
    list_filter = ['fetched_at']
    search_fields = ['location', 'weather_description']


@admin.register(ChatHistory)
class ChatHistoryAdmin(admin.ModelAdmin):
    list_display = ['farmer', 'message', 'created_at']
    list_filter = ['created_at']
    search_fields = ['farmer__username', 'message', 'response']

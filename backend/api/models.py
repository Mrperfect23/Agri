from django.db import models
from django.contrib.auth.models import User


class FarmerProfile(models.Model):
    """Extended profile for farmers"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='farmer_profile')
    phone = models.CharField(max_length=15, blank=True)
    location = models.CharField(max_length=200, blank=True)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    language_preference = models.CharField(
        max_length=10,
        choices=[('en', 'English'), ('hi', 'Hindi')],
        default='en'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s Profile"

    class Meta:
        db_table = 'farmer_profile'


class FarmData(models.Model):
    """Store farm-specific data"""
    farmer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='farms')
    farm_name = models.CharField(max_length=200)
    area_acres = models.FloatField(help_text="Farm area in acres")
    soil_type = models.CharField(max_length=100, blank=True)
    
    # Soil parameters
    nitrogen = models.FloatField(help_text="Nitrogen content (kg/ha)")
    phosphorus = models.FloatField(help_text="Phosphorus content (kg/ha)")
    potassium = models.FloatField(help_text="Potassium content (kg/ha)")
    ph = models.FloatField(help_text="Soil pH level")
    
    # Environmental data
    temperature = models.FloatField(null=True, blank=True, help_text="Temperature in Celsius")
    humidity = models.FloatField(null=True, blank=True, help_text="Humidity percentage")
    rainfall = models.FloatField(null=True, blank=True, help_text="Rainfall in mm")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.farm_name} - {self.farmer.username}"

    class Meta:
        db_table = 'farm_data'
        ordering = ['-created_at']


class CropRecommendation(models.Model):
    """Store crop recommendations history"""
    farmer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='crop_recommendations')
    farm_data = models.ForeignKey(FarmData, on_delete=models.CASCADE, null=True, blank=True)
    
    # Input parameters
    nitrogen = models.FloatField()
    phosphorus = models.FloatField()
    potassium = models.FloatField()
    ph = models.FloatField()
    temperature = models.FloatField()
    humidity = models.FloatField()
    rainfall = models.FloatField()
    
    # Recommendations
    recommended_crop_1 = models.CharField(max_length=100)
    recommended_crop_2 = models.CharField(max_length=100, blank=True)
    recommended_crop_3 = models.CharField(max_length=100, blank=True)
    confidence_score = models.FloatField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.farmer.username} - {self.recommended_crop_1}"

    class Meta:
        db_table = 'crop_recommendation'
        ordering = ['-created_at']


class FertilizerRecommendation(models.Model):
    """Store fertilizer recommendations"""
    farmer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='fertilizer_recommendations')
    crop_type = models.CharField(max_length=100)
    
    # Current NPK levels
    nitrogen = models.FloatField()
    phosphorus = models.FloatField()
    potassium = models.FloatField()
    
    # Recommendations
    fertilizer_type = models.CharField(max_length=200)
    quantity = models.FloatField(help_text="Quantity in kg/acre")
    application_method = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.farmer.username} - {self.fertilizer_type}"

    class Meta:
        db_table = 'fertilizer_recommendation'
        ordering = ['-created_at']


class WeatherData(models.Model):
    """Cache weather data"""
    location = models.CharField(max_length=200)
    latitude = models.FloatField()
    longitude = models.FloatField()
    
    temperature = models.FloatField()
    humidity = models.FloatField()
    pressure = models.FloatField(null=True, blank=True)
    wind_speed = models.FloatField(null=True, blank=True)
    rainfall = models.FloatField(null=True, blank=True)
    weather_description = models.CharField(max_length=200)
    
    fetched_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.location} - {self.fetched_at}"

    class Meta:
        db_table = 'weather_data'
        ordering = ['-fetched_at']


class ChatHistory(models.Model):
    """Store chatbot conversation history"""
    farmer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='chat_history')
    message = models.TextField()
    response = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.farmer.username} - {self.created_at}"

    class Meta:
        db_table = 'chat_history'
        ordering = ['-created_at']

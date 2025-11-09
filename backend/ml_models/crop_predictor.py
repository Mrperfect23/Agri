import numpy as np
from pathlib import Path
import joblib
import os


class CropPredictor:
    """
    Crop recommendation model
    Predicts the best crops based on soil and environmental parameters
    """
    
    # Crop database with optimal conditions
    CROP_DATA = {
        'Rice': {'N': [80, 100], 'P': [40, 60], 'K': [40, 60], 'pH': [5.5, 7.0], 'temp': [20, 30], 'humidity': [80, 90], 'rainfall': [150, 300]},
        'Wheat': {'N': [50, 70], 'P': [30, 50], 'K': [30, 50], 'pH': [6.0, 7.5], 'temp': [15, 25], 'humidity': [50, 70], 'rainfall': [50, 100]},
        'Cotton': {'N': [60, 80], 'P': [30, 50], 'K': [40, 60], 'pH': [6.0, 7.5], 'temp': [21, 30], 'humidity': [50, 80], 'rainfall': [60, 120]},
        'Maize': {'N': [80, 120], 'P': [40, 60], 'K': [30, 50], 'pH': [5.5, 7.0], 'temp': [18, 27], 'humidity': [60, 80], 'rainfall': [50, 100]},
        'Sugarcane': {'N': [80, 120], 'P': [50, 80], 'K': [60, 90], 'pH': [6.0, 7.5], 'temp': [21, 27], 'humidity': [70, 90], 'rainfall': [150, 250]},
        'Potato': {'N': [50, 80], 'P': [50, 80], 'K': [50, 80], 'pH': [5.0, 6.5], 'temp': [15, 20], 'humidity': [70, 90], 'rainfall': [50, 100]},
        'Tomato': {'N': [80, 120], 'P': [60, 100], 'K': [60, 100], 'pH': [6.0, 7.0], 'temp': [20, 27], 'humidity': [60, 80], 'rainfall': [60, 100]},
        'Chickpea': {'N': [20, 40], 'P': [30, 50], 'K': [20, 40], 'pH': [6.0, 7.5], 'temp': [20, 30], 'humidity': [60, 75], 'rainfall': [40, 60]},
        'Groundnut': {'N': [20, 40], 'P': [30, 60], 'K': [40, 70], 'pH': [6.0, 7.0], 'temp': [20, 30], 'humidity': [60, 80], 'rainfall': [50, 100]},
        'Mustard': {'N': [40, 60], 'P': [30, 50], 'K': [20, 40], 'pH': [6.0, 7.5], 'temp': [10, 25], 'humidity': [50, 70], 'rainfall': [40, 80]},
        'Soybean': {'N': [30, 50], 'P': [40, 60], 'K': [30, 50], 'pH': [6.0, 7.0], 'temp': [20, 30], 'humidity': [60, 80], 'rainfall': [60, 100]},
        'Millet': {'N': [40, 60], 'P': [20, 40], 'K': [20, 40], 'pH': [5.5, 7.0], 'temp': [25, 35], 'humidity': [40, 60], 'rainfall': [40, 60]},
    }
    
    def __init__(self):
        self.model_path = Path(__file__).parent / 'trained_models'
        self.model = None
        self._load_model()
    
    def _load_model(self):
        """Load pre-trained model if exists"""
        try:
            model_file = self.model_path / 'crop_model.pkl'
            if model_file.exists():
                self.model = joblib.load(model_file)
        except Exception as e:
            print(f"Could not load model: {e}")
            self.model = None
    
    def predict(self, nitrogen, phosphorus, potassium, ph, temperature, humidity, rainfall):
        """
        Predict the best crops based on input parameters
        Returns top 3 crop recommendations
        """
        input_data = {
            'N': nitrogen,
            'P': phosphorus,
            'K': potassium,
            'pH': ph,
            'temp': temperature,
            'humidity': humidity,
            'rainfall': rainfall
        }
        
        # Calculate suitability score for each crop
        scores = {}
        for crop, optimal in self.CROP_DATA.items():
            score = self._calculate_suitability(input_data, optimal)
            scores[crop] = score
        
        # Sort crops by score
        sorted_crops = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        
        # Get top 3 recommendations
        top_3 = sorted_crops[:3]
        
        return {
            'crop_1': top_3[0][0],
            'crop_2': top_3[1][0] if len(top_3) > 1 else '',
            'crop_3': top_3[2][0] if len(top_3) > 2 else '',
            'confidence': round(top_3[0][1] * 100, 2),
            'scores': {crop: round(score * 100, 2) for crop, score in sorted_crops[:5]},
            'explanation': self._generate_explanation(top_3[0][0], input_data)
        }
    
    def _calculate_suitability(self, input_data, optimal_ranges):
        """Calculate suitability score (0-1) for a crop"""
        scores = []
        
        for param in ['N', 'P', 'K', 'pH', 'temp', 'humidity', 'rainfall']:
            value = input_data[param]
            opt_min, opt_max = optimal_ranges[param]
            
            # Calculate score based on how close the value is to optimal range
            if opt_min <= value <= opt_max:
                score = 1.0  # Perfect match
            else:
                # Calculate distance from optimal range
                if value < opt_min:
                    distance = opt_min - value
                    range_size = opt_max - opt_min
                else:
                    distance = value - opt_max
                    range_size = opt_max - opt_min
                
                # Score decreases with distance
                score = max(0, 1 - (distance / (range_size * 2)))
            
            scores.append(score)
        
        # Average score with weights
        weights = [0.2, 0.15, 0.15, 0.15, 0.15, 0.1, 0.1]  # NPK, pH, temp, humidity, rainfall
        weighted_score = sum(s * w for s, w in zip(scores, weights))
        
        return weighted_score
    
    def _generate_explanation(self, crop, input_data):
        """Generate explanation for the recommendation"""
        optimal = self.CROP_DATA[crop]
        
        explanation = f"{crop} is recommended because:\n"
        
        # Check each parameter
        for param, label in [('N', 'Nitrogen'), ('P', 'Phosphorus'), ('K', 'Potassium'), 
                             ('pH', 'pH'), ('temp', 'Temperature'), 
                             ('humidity', 'Humidity'), ('rainfall', 'Rainfall')]:
            value = input_data[param]
            opt_min, opt_max = optimal[param]
            
            if opt_min <= value <= opt_max:
                explanation += f"✓ {label} level is optimal\n"
            elif value < opt_min:
                explanation += f"⚠ {label} is slightly low (can be improved)\n"
            else:
                explanation += f"⚠ {label} is slightly high (manageable)\n"
        
        return explanation


class CropYieldPredictor:
    """Predict potential crop yield (optional advanced feature)"""
    
    def predict_yield(self, crop, area_acres, nitrogen, phosphorus, potassium, 
                     ph, temperature, humidity, rainfall):
        """
        Predict expected yield
        Returns estimated yield in tons/acre
        """
        # Base yields (tons/acre) for optimal conditions
        base_yields = {
            'Rice': 2.5, 'Wheat': 2.0, 'Cotton': 1.5, 'Maize': 3.0,
            'Sugarcane': 35.0, 'Potato': 15.0, 'Tomato': 20.0,
            'Chickpea': 1.2, 'Groundnut': 1.5, 'Mustard': 1.0,
            'Soybean': 1.8, 'Millet': 1.5
        }
        
        if crop not in base_yields:
            return {'error': 'Crop not supported'}
        
        base_yield = base_yields[crop]
        
        # Calculate efficiency based on conditions (simplified)
        predictor = CropPredictor()
        optimal = predictor.CROP_DATA.get(crop, {})
        
        if not optimal:
            return {'error': 'No data for this crop'}
        
        input_data = {
            'N': nitrogen, 'P': phosphorus, 'K': potassium,
            'pH': ph, 'temp': temperature, 'humidity': humidity,
            'rainfall': rainfall
        }
        
        efficiency = predictor._calculate_suitability(input_data, optimal)
        
        # Calculate expected yield
        expected_yield_per_acre = base_yield * efficiency
        total_yield = expected_yield_per_acre * area_acres
        
        return {
            'crop': crop,
            'area_acres': area_acres,
            'yield_per_acre': round(expected_yield_per_acre, 2),
            'total_yield': round(total_yield, 2),
            'efficiency': round(efficiency * 100, 2),
            'unit': 'tons'
        }

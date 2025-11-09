class FertilizerAdvisor:
    """
    Fertilizer recommendation system
    Recommends fertilizer type and quantity based on soil NPK and crop type
    """
    
    # Optimal NPK levels for different crops
    CROP_NPK_REQUIREMENTS = {
        'Rice': {'N': 90, 'P': 50, 'K': 50},
        'Wheat': {'N': 60, 'P': 40, 'K': 40},
        'Cotton': {'N': 70, 'P': 40, 'K': 50},
        'Maize': {'N': 100, 'P': 50, 'K': 40},
        'Sugarcane': {'N': 100, 'P': 65, 'K': 75},
        'Potato': {'N': 65, 'P': 65, 'K': 65},
        'Tomato': {'N': 100, 'P': 80, 'K': 80},
        'Chickpea': {'N': 30, 'P': 40, 'K': 30},
        'Groundnut': {'N': 30, 'P': 45, 'K': 55},
        'Mustard': {'N': 50, 'P': 40, 'K': 30},
        'Soybean': {'N': 40, 'P': 50, 'K': 40},
        'Millet': {'N': 50, 'P': 30, 'K': 30},
    }
    
    # Fertilizer types
    FERTILIZERS = {
        'Urea': {'N': 46, 'P': 0, 'K': 0},
        'DAP': {'N': 18, 'P': 46, 'K': 0},
        'MOP': {'N': 0, 'P': 0, 'K': 60},
        'NPK 10:26:26': {'N': 10, 'P': 26, 'K': 26},
        'NPK 20:20:20': {'N': 20, 'P': 20, 'K': 20},
        'Ammonium Sulphate': {'N': 21, 'P': 0, 'K': 0},
        'SSP': {'N': 0, 'P': 16, 'K': 0},
        'Compost': {'N': 0.5, 'P': 0.5, 'K': 0.5},
    }
    
    def recommend(self, crop_type, nitrogen, phosphorus, potassium):
        """
        Recommend fertilizer based on crop and current NPK levels
        Returns fertilizer type, quantity, and application method
        """
        if crop_type not in self.CROP_NPK_REQUIREMENTS:
            crop_type = 'Wheat'  # Default
        
        required = self.CROP_NPK_REQUIREMENTS[crop_type]
        
        # Calculate deficiencies
        n_deficit = max(0, required['N'] - nitrogen)
        p_deficit = max(0, required['P'] - phosphorus)
        k_deficit = max(0, required['K'] - potassium)
        
        recommendations = []
        
        # Recommend fertilizers
        if n_deficit > 0:
            urea_kg = (n_deficit / 46) * 100
            recommendations.append(f"Urea: {round(urea_kg, 1)} kg/acre")
        
        if p_deficit > 0:
            dap_kg = (p_deficit / 46) * 100
            recommendations.append(f"DAP: {round(dap_kg, 1)} kg/acre")
        
        if k_deficit > 0:
            mop_kg = (k_deficit / 60) * 100
            recommendations.append(f"MOP: {round(mop_kg, 1)} kg/acre")
        
        if not recommendations:
            fertilizer_type = "No additional fertilizer needed"
            quantity = 0
            application_method = "Your soil has adequate NPK levels for this crop."
        else:
            fertilizer_type = ", ".join(recommendations)
            quantity = sum([
                (n_deficit / 46) * 100 if n_deficit > 0 else 0,
                (p_deficit / 46) * 100 if p_deficit > 0 else 0,
                (k_deficit / 60) * 100 if k_deficit > 0 else 0
            ])
            application_method = self._get_application_method(crop_type)
        
        return {
            'crop_type': crop_type,
            'current_npk': {'N': nitrogen, 'P': phosphorus, 'K': potassium},
            'required_npk': required,
            'deficiencies': {'N': n_deficit, 'P': p_deficit, 'K': k_deficit},
            'fertilizer_type': fertilizer_type,
            'quantity': round(quantity, 2),
            'application_method': application_method,
            'recommendations': recommendations
        }
    
    def _get_application_method(self, crop_type):
        """Get application method based on crop"""
        methods = {
            'Rice': "Apply basal dose before transplanting. Top dress nitrogen in 2-3 splits.",
            'Wheat': "Apply full P&K and 1/3 N at sowing. Remaining N in 2 splits at 21 and 40 days.",
            'Cotton': "Apply basal dose at sowing. Top dress nitrogen at square formation stage.",
            'Maize': "Apply basal dose at sowing. Side dress nitrogen at knee-high stage.",
            'Sugarcane': "Apply in furrows at planting. Top dress after 45 and 90 days.",
            'Potato': "Apply full dose at planting time mixed with soil.",
            'Tomato': "Apply basal dose at transplanting. Top dress every 2 weeks.",
        }
        return methods.get(crop_type, "Apply basal dose at sowing. Top dress as needed during growth.")

import random


class AgriChatbot:
    """
    Rule-based agricultural chatbot
    Provides farming advice and answers common questions
    """
    
    def __init__(self):
        self.responses = {
            'greeting': [
                "Namaste! 🌾 How can I help you with your farming today?",
                "Hello farmer! I'm here to assist you. What would you like to know?",
                "Welcome! Ask me anything about crops, soil, or farming practices."
            ],
            'crop_advice': [
                "I recommend checking your soil's NPK levels first. Based on that, I can suggest the best crops. Use the Crop Recommendation tool!",
                "For crop selection, consider your soil type, rainfall pattern, and local climate. Would you like a personalized recommendation?",
                "Different crops need different conditions. Tell me about your soil and weather, and I'll suggest suitable crops."
            ],
            'fertilizer': [
                "Fertilizer needs depend on your crop and current soil nutrients. Use our Fertilizer Advisory tool for precise recommendations.",
                "Organic fertilizers like compost improve soil health. Chemical fertilizers give quick results. What's your crop?",
                "NPK ratio is crucial. Nitrogen for leaves, Phosphorus for roots, Potassium for overall health."
            ],
            'weather': [
                "Check the Weather Dashboard for your area's forecast. Planning around weather is key to good farming!",
                "Weather affects every farming decision. I recommend checking forecasts before planting or applying pesticides.",
                "Unexpected rain or heat can damage crops. Stay updated with our Weather feature."
            ],
            'pest': [
                "Common pests include aphids, caterpillars, and beetles. Can you describe the problem or upload a leaf image?",
                "Use neem oil as an organic pesticide. For severe infestations, consult local agricultural officers.",
                "Pest management is crucial. Try crop rotation, companion planting, and regular monitoring."
            ],
            'irrigation': [
                "Drip irrigation saves 40-70% water compared to flood irrigation. It's best for most crops.",
                "Water early morning or evening to reduce evaporation. Check soil moisture before irrigating.",
                "Different crops need different water amounts. Rice needs flooding, wheat needs moderate water."
            ],
            'default': [
                "That's an interesting question! For detailed advice, I recommend consulting our tools or a local agricultural expert.",
                "I'm here to help! Could you rephrase your question? I can assist with crops, fertilizers, weather, and pests.",
                "For specific technical queries, please use our specialized tools or contact an agronomist."
            ]
        }
        
        self.keywords = {
            'greeting': ['hello', 'hi', 'namaste', 'hey', 'good morning', 'good evening'],
            'crop_advice': ['crop', 'plant', 'grow', 'cultivate', 'which crop', 'best crop', 'recommend crop'],
            'fertilizer': ['fertilizer', 'fertiliser', 'npk', 'urea', 'dap', 'nutrients', 'manure'],
            'weather': ['weather', 'rain', 'temperature', 'climate', 'forecast', 'humidity'],
            'pest': ['pest', 'insect', 'disease', 'bug', 'caterpillar', 'infection', 'damage'],
            'irrigation': ['water', 'irrigation', 'drip', 'sprinkler', 'watering'],
        }
    
    def get_response(self, message):
        """
        Generate response based on user message
        """
        message_lower = message.lower()
        
        # Check for keywords
        for category, keywords in self.keywords.items():
            for keyword in keywords:
                if keyword in message_lower:
                    return random.choice(self.responses[category])
        
        # Default response
        return random.choice(self.responses['default'])
    
    def get_farming_tip(self):
        """Get a random farming tip"""
        tips = [
            "💡 Tip: Test your soil every season for optimal crop planning.",
            "💡 Tip: Crop rotation prevents soil depletion and reduces pests.",
            "💡 Tip: Mulching conserves soil moisture and suppresses weeds.",
            "💡 Tip: Plant legumes to naturally increase soil nitrogen.",
            "💡 Tip: Monitor weather forecasts for timely planting and harvesting.",
            "💡 Tip: Use organic compost to improve soil structure and fertility.",
            "💡 Tip: Drip irrigation can save up to 70% water compared to flooding.",
            "💡 Tip: Intercropping increases yield and reduces pest risk.",
        ]
        return random.choice(tips)

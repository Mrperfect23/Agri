# 🌾 Smart AgriAdvisor

## Overview
Smart AgriAdvisor is an AI-powered web platform that helps farmers make data-driven decisions about crop selection, fertilizer usage, and pest management using real-time weather data and machine learning models.

## 🎯 Key Features

### Farmer Features
- **Crop Recommendation**: AI-based suggestions based on soil (NPK, pH), weather, and rainfall
- **Fertilizer Advisory**: Personalized fertilizer recommendations
- **Weather Dashboard**: Real-time weather forecasts
- **Pest & Disease Detection**: Image-based pest identification
- **Multilingual Support**: Hindi + English
- **AI Chatbot**: Interactive farming assistant
- **Reports & History**: Track past recommendations and yields

### Admin Features
- Dashboard for monitoring farmer activities
- Knowledge base management
- Data visualization and analytics

## 🛠️ Tech Stack

### Frontend
- **React.js** - Modern UI framework
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **i18next** - Multilingual support

### Backend
- **Django** - REST API framework
- **Django REST Framework** - API development
- **MongoDB** - Database
- **TensorFlow/Scikit-learn** - ML models

### APIs & Services
- **OpenWeatherMap API** - Weather data

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- Python 3.9+
- MongoDB (optional, SQLite for development)
- OpenWeatherMap API Key

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

### Environment Variables

**backend/.env**
```
SECRET_KEY=your-django-secret-key
OPENWEATHER_API_KEY=your-api-key
```

**frontend/.env**
```
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_OPENWEATHER_API_KEY=your-api-key
```

## 📊 ML Models

### Crop Recommendation Model
- **Input**: Soil NPK, pH, rainfall, temperature, humidity
- **Output**: Top 3 recommended crops
- **Algorithm**: Random Forest Classifier

### Fertilizer Recommendation
- **Input**: Soil NPK levels, crop type
- **Output**: Fertilizer type and quantity
- **Algorithm**: Rule-based + ML

## 🌐 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/register/` | POST | Register new farmer |
| `/api/login/` | POST | User authentication |
| `/api/predict-crop/` | POST | Get crop recommendations |
| `/api/fertilizer-advice/` | POST | Get fertilizer suggestions |
| `/api/weather/` | GET | Fetch weather forecast |
| `/api/history/` | GET | Get user history |
| `/api/chatbot/` | POST | AI chatbot interaction |

## 🎨 Design System

### Color Palette
- Primary: `#10b981` (Green)
- Secondary: `#f59e0b` (Amber)
- Accent: `#84cc16` (Lime)
- Background: `#fafaf9` (Stone)
- Text: `#1c1917` (Stone)

## 🎯 Impact Statement

"Smart AgriAdvisor empowers farmers with real-time, AI-driven insights to make informed decisions on crops, fertilizers, and irrigation — improving productivity, reducing waste, and ensuring sustainable farming."

## 📝 License
MIT License

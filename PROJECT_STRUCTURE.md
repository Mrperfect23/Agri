# Smart AgriAdvisor - Project Structure

## Overview
```
smart-agriadvisor/
├── backend/                 # Django REST API
├── frontend/                # React Application
├── README.md
├── SETUP.md
└── .gitignore
```

## Backend Structure

```
backend/
├── api/                     # Main API application
│   ├── models.py           # Database models
│   ├── serializers.py      # DRF serializers
│   ├── views.py            # API views
│   ├── urls.py             # URL routing
│   └── admin.py            # Admin configuration
│
├── config/                  # Django configuration
│   ├── settings.py         # Project settings
│   ├── urls.py             # Root URL configuration
│   ├── wsgi.py             # WSGI configuration
│   └── asgi.py             # ASGI configuration
│
├── ml_models/              # Machine Learning models
│   ├── crop_predictor.py   # Crop recommendation engine
│   ├── fertilizer_advisor.py  # Fertilizer recommendation
│   └── chatbot.py          # Rule-based chatbot
│
├── manage.py               # Django management script
├── requirements.txt        # Python dependencies
├── .env.example           # Environment variables template
└── db.sqlite3             # SQLite database (dev)
```

## Frontend Structure

```
frontend/
├── public/
│   ├── index.html          # HTML template
│   └── manifest.json       # PWA manifest
│
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navbar.js
│   │   ├── Card.js
│   │   ├── Button.js
│   │   └── Input.js
│   │
│   ├── pages/              # Page components
│   │   ├── HomePage.js
│   │   ├── LoginPage.js
│   │   ├── RegisterPage.js
│   │   ├── Dashboard.js
│   │   ├── CropAdvisor.js
│   │   ├── FertilizerAdvisor.js
│   │   ├── WeatherPage.js
│   │   ├── ReportsPage.js
│   │   └── ChatbotPage.js
│   │
│   ├── context/            # React Context
│   │   └── AuthContext.js  # Authentication state
│   │
│   ├── services/           # API services
│   │   └── api.js          # Axios configuration
│   │
│   ├── i18n/               # Internationalization
│   │   ├── config.js
│   │   └── locales/
│   │       ├── en.json     # English translations
│   │       └── hi.json     # Hindi translations
│   │
│   ├── App.js              # Main app component
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
│
├── package.json            # NPM dependencies
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.js       # PostCSS config
└── .env.example           # Environment variables template
```

## Key Features by File

### Backend

#### `api/models.py`
- **FarmerProfile**: Extended user profile with location & preferences
- **FarmData**: Soil and farm information storage
- **CropRecommendation**: History of crop recommendations
- **FertilizerRecommendation**: Fertilizer advice history
- **WeatherData**: Cached weather information
- **ChatHistory**: Chatbot conversation logs

#### `api/views.py`
- **Authentication**: Login, Register, Profile
- **Crop Prediction**: AI-based crop recommendations
- **Fertilizer Advice**: NPK-based fertilizer suggestions
- **Weather API**: Real-time weather data
- **Chatbot**: AI assistant responses
- **History**: Past recommendations retrieval

#### `ml_models/crop_predictor.py`
- Crop recommendation algorithm
- Suitability score calculation
- Multiple crop database
- Yield prediction (optional)

#### `ml_models/fertilizer_advisor.py`
- NPK deficiency calculation
- Fertilizer type recommendation
- Application method suggestions
- Crop-specific requirements

#### `ml_models/chatbot.py`
- Rule-based chatbot logic
- Keyword matching
- Farming tips and advice
- Context-aware responses

### Frontend

#### `context/AuthContext.js`
- User authentication state
- Login/Logout functions
- Token management
- Protected route handling

#### `services/api.js`
- Axios instance configuration
- API endpoint definitions
- Token interceptors
- Error handling

#### `pages/CropAdvisor.js`
- Soil parameter input form
- AI crop recommendation display
- Suitability scores visualization
- Explanation and alternatives

#### `pages/FertilizerAdvisor.js`
- Crop and NPK input form
- Fertilizer recommendations
- NPK deficit analysis
- Application instructions

#### `pages/WeatherPage.js`
- Location-based weather search
- Current conditions display
- Weather parameter cards
- Farming advisory based on weather

#### `pages/ChatbotPage.js`
- Real-time chat interface
- Message history
- Quick question buttons
- AI assistant integration

#### `pages/Dashboard.js`
- Weather summary
- Quick action cards
- Stats overview
- Farming tips

#### `pages/ReportsPage.js`
- Crop recommendation history
- Fertilizer advice history
- Data visualization
- Timeline view

## API Endpoints

### Authentication
- `POST /api/register/` - Register new user
- `POST /api/login/` - User login
- `GET /api/profile/` - Get user profile
- `POST /api/token/refresh/` - Refresh JWT token

### Crop & Fertilizer
- `POST /api/predict-crop/` - Get crop recommendations
- `POST /api/fertilizer-advice/` - Get fertilizer advice

### Weather
- `GET /api/weather/` - Get weather data

### History & Reports
- `GET /api/history/?type=crop` - Crop recommendation history
- `GET /api/history/?type=fertilizer` - Fertilizer advice history

### Chatbot
- `POST /api/chatbot/` - Send message to chatbot
- `GET /api/chat-history/` - Get chat history

### Farm Management
- `GET /api/farms/` - List all farms
- `POST /api/farms/` - Create new farm
- `PUT /api/farms/{id}/` - Update farm
- `DELETE /api/farms/{id}/` - Delete farm

## Technology Stack

### Backend
- **Django 4.2** - Web framework
- **Django REST Framework** - API development
- **SimpleJWT** - Authentication
- **Scikit-learn** - ML models
- **Requests** - External API calls

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **i18next** - Internationalization
- **Lucide React** - Icons
- **Recharts** - Data visualization

### External APIs
- **OpenWeatherMap** - Weather data

## Database Schema

### Users & Profiles
- User (Django built-in)
- FarmerProfile (1-to-1 with User)

### Farm Data
- FarmData (Many-to-1 with User)

### Recommendations
- CropRecommendation (Many-to-1 with User)
- FertilizerRecommendation (Many-to-1 with User)

### Additional Data
- WeatherData (Cached weather info)
- ChatHistory (Conversation logs)

## Future Enhancements

### Planned Features
- [ ] Pest detection using image recognition
- [ ] Voice assistant integration
- [ ] SMS/WhatsApp alerts
- [ ] Community forum
- [ ] Yield prediction ML model
- [ ] Market price integration
- [ ] Irrigation scheduling

### Technical Improvements
- [ ] Add unit tests
- [ ] Implement Redis caching
- [ ] Add PostgreSQL support
- [ ] Create Docker setup
- [ ] CI/CD pipeline
- [ ] API documentation (Swagger)
- [ ] Performance optimization

## Contributing

To contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests
5. Submit a pull request

## License

MIT License - See LICENSE file for details

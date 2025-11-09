# Smart AgriAdvisor - Setup Guide

## Quick Start

### Prerequisites
- **Python 3.9+**
- **Node.js 18+**
- **Git**

### Backend Setup (Django)

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment**
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - Linux/Mac:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Create .env file**
   ```bash
   copy .env.example .env
   ```
   
   Edit `.env` and add your configuration:
   ```
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   OPENWEATHER_API_KEY=your-api-key
   ```

6. **Run migrations**
   ```bash
   python manage.py migrate
   ```

7. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

8. **Start development server**
   ```bash
   python manage.py runserver
   ```

   Backend will run on: `http://localhost:8000`

### Frontend Setup (React)

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   copy .env.example .env
   ```
   
   Edit `.env`:
   ```
   REACT_APP_API_URL=http://localhost:8000/api
   REACT_APP_OPENWEATHER_API_KEY=your-api-key
   ```

4. **Start development server**
   ```bash
   npm start
   ```

   Frontend will run on: `http://localhost:3000`

## API Keys

### OpenWeather API Key
1. Go to https://openweathermap.org/api
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add it to both backend and frontend `.env` files

## Testing the Application

1. **Backend API Health Check**
   ```
   http://localhost:8000/api/health/
   ```

2. **Register a new user**
   - Go to `http://localhost:3000/register`
   - Fill in the registration form
   - Login with your credentials

3. **Test Features**
   - **Dashboard**: View weather and quick actions
   - **Crop Advisor**: Get AI crop recommendations
   - **Fertilizer Advisor**: Get fertilizer suggestions
   - **Weather**: Check real-time weather
   - **Chatbot**: Chat with AI assistant
   - **Reports**: View your history

## Common Issues

### Backend Issues

**Issue**: `ModuleNotFoundError`
**Solution**: Make sure virtual environment is activated and dependencies are installed

**Issue**: Database errors
**Solution**: Run `python manage.py migrate` again

**Issue**: CORS errors
**Solution**: Check that `CORS_ALLOW_ALL_ORIGINS = True` in settings.py

### Frontend Issues

**Issue**: `Module not found` errors
**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install`

**Issue**: API connection errors
**Solution**: Verify `.env` file has correct `REACT_APP_API_URL`

**Issue**: Blank page
**Solution**: Check browser console for errors, ensure backend is running

## Development Tips

### Backend (Django)
- **Admin panel**: `http://localhost:8000/admin/`
- **API docs**: Check `backend/api/urls.py` for all endpoints
- **Database**: SQLite (development) - `db.sqlite3`

### Frontend (React)
- **Components**: Located in `src/components/`
- **Pages**: Located in `src/pages/`
- **Styling**: Tailwind CSS classes
- **API calls**: `src/services/api.js`

## Production Deployment

### Backend (Railway/Heroku)
1. Set environment variables
2. Install `gunicorn`
3. Use production database (PostgreSQL)
4. Set `DEBUG=False`
5. Configure `ALLOWED_HOSTS`

### Frontend (Vercel/Netlify)
1. Run `npm run build`
2. Deploy `build` folder
3. Set environment variables
4. Configure API URL

## Support

For issues or questions:
1. Check documentation
2. Review error logs
3. Verify environment variables
4. Ensure all services are running

## Next Steps

1. ✅ Test all features
2. ✅ Add your farm data
3. ✅ Get crop recommendations
4. ✅ Explore the chatbot
5. ✅ Track your history

Happy Farming! 🌾

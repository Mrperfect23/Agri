# 🚀 Run Smart AgriAdvisor on Localhost

## Quick Start Guide - Run Both Servers

### Prerequisites Check
- ✅ Python virtual environment setup
- ✅ Node modules installed
- ✅ Database migrations applied
- ✅ Environment files configured

## 🎯 Method 1: Run Both Servers Manually (Recommended)

### Terminal 1: Start Backend Server

```powershell
# Open first terminal
cd d:\Agri\backend

# Activate virtual environment
.\venv\Scripts\activate

# Run Django server
python manage.py runserver

# You should see:
# Starting development server at http://127.0.0.1:8000/
```

**Backend running at:** `http://localhost:8000`

### Terminal 2: Start Frontend Server

```powershell
# Open second terminal
cd d:\Agri\frontend

# Run React development server
npm start

# Browser will auto-open at:
# http://localhost:3000
```

**Frontend running at:** `http://localhost:3000`

## 🎯 Method 2: Run from Root Directory

### Terminal 1: Backend
```powershell
cd d:\Agri
cd backend
.\venv\Scripts\python.exe manage.py runserver
```

### Terminal 2: Frontend
```powershell
cd d:\Agri
cd frontend
npm start
```

## ✅ Verify Everything is Working

### Step 1: Check Backend Health
Open browser and visit:
```
http://localhost:8000/api/health/
```

You should see:
```json
{
  "status": "healthy",
  "message": "Smart AgriAdvisor API is running"
}
```

### Step 2: Check Frontend
Browser should automatically open:
```
http://localhost:3000
```

You should see the Smart AgriAdvisor homepage.

### Step 3: Test Login
1. Go to Register: `http://localhost:3000/register`
2. Create a test account
3. Login and test features

## 🔧 Quick Start Script

### Create start-backend.bat
Create a file `d:\Agri\start-backend.bat`:
```batch
@echo off
cd backend
call venv\Scripts\activate
python manage.py runserver
pause
```

### Create start-frontend.bat
Create a file `d:\Agri\start-frontend.bat`:
```batch
@echo off
cd frontend
npm start
pause
```

### Usage:
1. Double-click `start-backend.bat`
2. Double-click `start-frontend.bat`
3. Both servers start automatically!

## 🌐 Access Your Application

Once both servers are running:

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Main application UI |
| **Backend API** | http://localhost:8000/api/ | Django REST API |
| **Admin Panel** | http://localhost:8000/admin/ | Django admin (if superuser created) |
| **API Docs** | http://localhost:8000/api/ | Available endpoints |

## 📱 Features Available Locally

When running locally, you can access:

✅ **Dashboard** - Overview of your farm data
✅ **Crop Advisor** - AI-powered crop recommendations
✅ **Fertilizer Advisor** - Get fertilizer suggestions
✅ **Weather** - Real-time weather data (needs OpenWeather API key)
✅ **Chatbot** - Agricultural AI assistant
✅ **Reports** - View your recommendation history
✅ **User Authentication** - Register, Login, Logout

## 🛠️ Troubleshooting

### Backend Won't Start

**Error: Port 8000 already in use**
```powershell
# Kill the process using port 8000
netstat -ano | findstr :8000
taskkill /PID <PID_NUMBER> /F

# Then restart backend
```

**Error: Module not found**
```powershell
cd backend
.\venv\Scripts\activate
pip install -r requirements.txt
```

**Error: Database errors**
```powershell
cd backend
.\venv\Scripts\python.exe manage.py migrate
```

### Frontend Won't Start

**Error: Port 3000 already in use**
```powershell
# Kill node processes
taskkill /F /IM node.exe /T

# Or change port
set PORT=3001 && npm start
```

**Error: Module not found**
```powershell
cd frontend
rm -r node_modules package-lock.json
npm install
```

**Error: Cannot connect to API**
- Check backend is running on port 8000
- Verify `.env` file has: `REACT_APP_API_URL=http://localhost:8000/api`

### Weather API Not Working

**Error: Failed to fetch weather data**
1. Check `backend\.env` has OpenWeather API key
2. Verify API key is valid and activated
3. Restart backend server after adding key

## 🔄 Restart Servers

### Restart Backend:
```powershell
# In backend terminal
Ctrl+C  # Stop server
python manage.py runserver  # Start again
```

### Restart Frontend:
```powershell
# In frontend terminal
Ctrl+C  # Stop server
npm start  # Start again
```

## 💡 Development Tips

### Hot Reload
- **Frontend:** Auto-reloads on file changes
- **Backend:** Auto-reloads on Python file changes

### View Logs
- **Backend:** Terminal running Django shows all API requests
- **Frontend:** Browser DevTools Console (F12)

### Test API Endpoints
Use browser or tools like:
- Postman: https://www.postman.com/
- Thunder Client (VS Code extension)
- Browser: Visit endpoints directly

## 📊 Database Management

### View Database (SQLite)
```powershell
cd backend
.\venv\Scripts\python.exe manage.py dbshell
```

### Create Superuser (Admin Access)
```powershell
cd backend
.\venv\Scripts\python.exe manage.py createsuperuser
# Follow prompts to create admin account
# Access admin panel at: http://localhost:8000/admin/
```

### Reset Database (if needed)
```powershell
cd backend
rm db.sqlite3
.\venv\Scripts\python.exe manage.py migrate
```

## 🎯 Daily Development Workflow

1. **Morning startup:**
   - Open 2 terminals
   - Start backend in terminal 1
   - Start frontend in terminal 2

2. **During development:**
   - Make code changes
   - Servers auto-reload
   - Test in browser

3. **End of day:**
   - Press Ctrl+C in both terminals
   - Close terminals

## 🌟 Your Local Environment

**Backend:** `http://localhost:8000`
- Django API running
- SQLite database
- All API endpoints available

**Frontend:** `http://localhost:3000`
- React development server
- Hot reload enabled
- DevTools available

**Status:** Both servers needed for full functionality

---

## Quick Commands Reference

```powershell
# Backend
cd d:\Agri\backend
.\venv\Scripts\activate
python manage.py runserver

# Frontend  
cd d:\Agri\frontend
npm start

# Stop servers
Ctrl+C (in each terminal)
```

**Happy Coding! 🌾💻**

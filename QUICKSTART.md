# ⚡ Quick Start Guide - Smart AgriAdvisor

## 🚀 Get Running in 5 Minutes!

### Step 1: Clone & Setup (1 minute)

```bash
# If you have the project already, skip to Step 2
cd d:/Agri
```

### Step 2: Backend Setup (2 minutes)

```bash
# Open first terminal
cd backend

# Create virtual environment
python -m venv venv

# Activate it
venv\Scripts\activate

# Install dependencies (this takes ~1 minute)
pip install -r requirements.txt

# Setup database
python manage.py migrate

# Start server
python manage.py runserver
```

✅ **Backend running at**: http://localhost:8000

### Step 3: Frontend Setup (2 minutes)

```bash
# Open second terminal
cd frontend

# Install dependencies (this takes ~1-2 minutes)
npm install

# Start development server
npm start
```

✅ **Frontend running at**: http://localhost:3000

### Step 4: Test It! (30 seconds)

1. **Open browser**: http://localhost:3000
2. **Click "Register"**
3. **Create account**: username: `test`, password: `test123`
4. **Go to Crop Advisor**
5. **Enter sample data**:
   - N: 90, P: 42, K: 43
   - pH: 6.5, Temp: 25, Humidity: 80, Rainfall: 200
6. **Click "Get Recommendation"** ✨

---

## 🎯 Common Issues & Quick Fixes

### ❌ "Module not found" (Backend)
```bash
# Make sure venv is activated
venv\Scripts\activate
pip install -r requirements.txt
```

### ❌ "npm ERR!" (Frontend)
```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

### ❌ "Port already in use"
```bash
# Backend (port 8000)
netstat -ano | findstr :8000
taskkill /PID <pid> /F

# Frontend (port 3000)
netstat -ano | findstr :3000
taskkill /PID <pid> /F
```

### ❌ "CORS errors"
- Make sure backend is running on port 8000
- Frontend on port 3000
- Check browser console for actual error

---

## 📚 What You Can Do Now

### ✅ Available Features
- 🌾 **Crop Recommendations** - AI-powered suggestions
- 🌱 **Fertilizer Advisory** - NPK-based advice
- ☁️ **Weather Dashboard** - Real-time data (needs API key)
- 💬 **AI Chatbot** - Smart farming assistant
- 📊 **Reports & History** - Track your recommendations
- 🌐 **Language Toggle** - Switch between EN/HI

### ⚠️ Requires API Key
- Weather feature needs OpenWeather API key
- Get free key: https://openweathermap.org/api
- Add to `backend/.env`: `OPENWEATHER_API_KEY=your_key`

---

## 🎨 Test Data Samples

### Crop Advisor Test Cases

**Test Case 1: Rice**
```
N: 90, P: 42, K: 43
pH: 6.5, Temp: 25°C
Humidity: 80%, Rainfall: 200mm
Expected: Rice (95%+ match)
```

**Test Case 2: Wheat**
```
N: 60, P: 40, K: 40
pH: 6.8, Temp: 20°C
Humidity: 60%, Rainfall: 80mm
Expected: Wheat (90%+ match)
```

**Test Case 3: Cotton**
```
N: 70, P: 40, K: 50
pH: 7.0, Temp: 28°C
Humidity: 65%, Rainfall: 100mm
Expected: Cotton (85%+ match)
```

### Fertilizer Advisor Test Cases

**Test Case 1: Rice - Low Nitrogen**
```
Crop: Rice
Current NPK: N:50, P:50, K:50
Expected: Urea recommendation ~87 kg/acre
```

**Test Case 2: Wheat - Balanced**
```
Crop: Wheat
Current NPK: N:60, P:40, K:40
Expected: No additional fertilizer needed
```

---

## 🎯 Quick Navigation

Once running, explore these pages:

1. **Home** → http://localhost:3000/
2. **Register** → http://localhost:3000/register
3. **Login** → http://localhost:3000/login
4. **Dashboard** → http://localhost:3000/dashboard
5. **Crop Advisor** → http://localhost:3000/crop-advisor
6. **Fertilizer Advisor** → http://localhost:3000/fertilizer-advisor
7. **Weather** → http://localhost:3000/weather
8. **Chatbot** → http://localhost:3000/chatbot
9. **Reports** → http://localhost:3000/reports

**Backend API** → http://localhost:8000/api/
**Admin Panel** → http://localhost:8000/admin/

---

## 🔧 Development Mode Features

### Auto-Reload
- **Backend**: Changes in Python files auto-reload Django
- **Frontend**: Changes in React files auto-reload browser

### Debug Mode
- **Backend**: `DEBUG=True` shows detailed errors
- **Frontend**: React DevTools in browser console

### API Testing
Use these tools to test backend APIs:
- **Postman**: Import endpoints
- **Thunder Client** (VS Code)
- **Browser**: Direct API calls

---

## 📝 Next Steps

### 1. Customize Your Setup
- Add your OpenWeather API key
- Change secret key in backend/.env
- Update app name/branding

### 2. Create Admin User
```bash
cd backend
python manage.py createsuperuser
# Username: admin
# Password: admin123
```

### 3. Explore Admin Panel
- Go to http://localhost:8000/admin/
- Login with admin credentials
- View database records
- Manage users

### 4. Test All Features
- Register a new user
- Get crop recommendations
- Try fertilizer advisor
- Chat with bot
- Check reports
- Toggle language

### 5. Read Full Documentation
- `README.md` - Overview
- `SETUP.md` - Detailed setup
- `FEATURES.md` - Feature documentation
- `DEPLOYMENT.md` - Deploy to production
- `PROJECT_STRUCTURE.md` - Code organization

---

## 💡 Pro Tips

1. **Keep Both Terminals Open**: One for backend, one for frontend
2. **Check Console**: Browser console shows frontend errors
3. **Check Terminal**: Backend terminal shows API errors
4. **Use DevTools**: React DevTools for debugging
5. **Test API First**: Verify backend works before testing frontend
6. **Clear Cache**: If issues persist, clear browser cache

---

## 🆘 Need Help?

### Check These First
1. Is Python 3.9+ installed? `python --version`
2. Is Node.js 18+ installed? `node --version`
3. Is virtual environment activated? (should see `(venv)`)
4. Are both servers running? (check terminals)
5. Correct ports? Backend:8000, Frontend:3000

### Still Stuck?
1. Read error message carefully
2. Check SETUP.md for detailed instructions
3. Google the specific error
4. Check Django/React documentation
5. Review project structure in PROJECT_STRUCTURE.md

---

## ✅ Success Checklist

Before considering setup complete:

- [ ] Backend server running without errors
- [ ] Frontend loads in browser
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Dashboard shows properly
- [ ] Crop Advisor returns recommendations
- [ ] Fertilizer Advisor works
- [ ] Weather page loads (with/without API key)
- [ ] Chatbot responds
- [ ] Can view reports
- [ ] Language toggle works

---

## 🎉 You're All Set!

Your Smart AgriAdvisor platform is now running locally!

**Time to explore and test all features!** 🌾

**Happy Farming! 🚜✨**

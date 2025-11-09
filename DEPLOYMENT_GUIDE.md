# 🚀 Deployment Guide - Smart AgriAdvisor

## Overview

Your application has two parts:
1. **Frontend** (React) - Will deploy to Netlify
2. **Backend** (Django API) - Needs separate deployment

## 📦 Frontend Deployment (Netlify) - Easy & Free

### Option A: Deploy via Netlify CLI (What we're doing)

The frontend will be deployed automatically using Netlify CLI.

### Option B: Deploy via Netlify Website (Manual)

1. Go to https://www.netlify.com/
2. Sign up / Login
3. Click "Add new site" → "Deploy manually"
4. Drag and drop the `frontend/build` folder
5. Your site is live!

## 🔧 Backend Deployment Options

Your backend needs to be deployed separately. Here are the best FREE options:

### Option 1: Railway (Recommended - Easiest)

**Why Railway:**
- ✅ Free tier: 500 hours/month
- ✅ Automatic SSL
- ✅ Easy database setup
- ✅ GitHub integration

**Steps:**
1. Go to https://railway.app/
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects Django
6. Add environment variables:
   - `SECRET_KEY` - Your Django secret key
   - `OPENWEATHER_API_KEY` - Your OpenWeather key
   - `DATABASE_TYPE` - `sqlite` or `mongodb`
7. Click Deploy!

### Option 2: Render

**Why Render:**
- ✅ Free tier available
- ✅ Automatic SSL
- ✅ PostgreSQL included

**Steps:**
1. Go to https://render.com/
2. Sign up
3. Click "New" → "Web Service"
4. Connect your GitHub repo
5. Settings:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn config.wsgi:application`
6. Add environment variables
7. Click "Create Web Service"

### Option 3: PythonAnywhere

**Why PythonAnywhere:**
- ✅ Simple Python hosting
- ✅ Free tier: 1 web app

**Steps:**
1. Go to https://www.pythonanywhere.com/
2. Sign up for free account
3. Upload your code
4. Configure WSGI
5. Add environment variables

## 🔑 Environment Variables for Production

### Backend (.env for production):
```bash
SECRET_KEY=your-production-secret-key-generate-new-one
DEBUG=False
ALLOWED_HOSTS=your-backend-domain.com,.netlify.app
OPENWEATHER_API_KEY=your-openweather-api-key
DATABASE_TYPE=sqlite
```

### Frontend (Netlify Environment Variables):
```bash
REACT_APP_API_URL=https://your-backend-domain.com/api
```

## 📝 After Backend Deployment

Once your backend is deployed:

1. **Get Backend URL** (e.g., `https://your-app.railway.app`)

2. **Update Frontend Environment Variable:**
   - Go to Netlify dashboard
   - Site settings → Environment variables
   - Add: `REACT_APP_API_URL` = `https://your-app.railway.app/api`
   - Trigger redeploy

3. **Update Django ALLOWED_HOSTS:**
   - In Railway/Render dashboard
   - Add environment variable:
   - `ALLOWED_HOSTS` = `your-backend-domain.com,.netlify.app`

## 🔒 Security Checklist

Before deploying:

- [ ] Generate new SECRET_KEY for production
- [ ] Set DEBUG=False in production
- [ ] Configure ALLOWED_HOSTS
- [ ] Use HTTPS for API calls
- [ ] Don't commit .env files to Git
- [ ] Enable CORS only for your frontend domain

## 📊 Production Database

### SQLite (Current)
- ✅ Works for small apps
- ⚠️ Files can be lost on redeploy
- 💡 Good for testing

### PostgreSQL (Recommended for production)
1. Use Railway/Render built-in PostgreSQL
2. Update requirements.txt: add `psycopg2-binary`
3. Update DATABASE settings in settings.py
4. Run migrations: `python manage.py migrate`

## 🌐 Custom Domain (Optional)

### Frontend (Netlify):
1. Netlify dashboard → Domain settings
2. Add custom domain
3. Update DNS records

### Backend (Railway/Render):
1. Provider dashboard → Custom domain
2. Add your domain
3. Update DNS

## 🚨 Common Issues

**CORS Errors:**
- Update CORS_ALLOWED_ORIGINS in settings.py
- Add your Netlify domain

**API not connecting:**
- Check REACT_APP_API_URL environment variable
- Verify backend is running
- Check ALLOWED_HOSTS setting

**Static files not loading:**
- Run: `python manage.py collectstatic`
- Configure static file serving

## 📞 Quick Deployment Checklist

Frontend (Netlify):
- [x] Build folder created
- [ ] Deployed to Netlify
- [ ] Environment variables set
- [ ] Custom domain (optional)

Backend:
- [ ] Choose hosting provider
- [ ] Deploy code
- [ ] Set environment variables
- [ ] Run migrations
- [ ] Test API endpoints

## 🎯 Deployment Command Reference

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Deploy Frontend (Netlify CLI):**
```bash
netlify deploy --prod --dir=frontend/build
```

**Backend Requirements:**
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic
gunicorn config.wsgi:application
```

---

## Next Steps

1. ✅ Frontend will be deployed to Netlify
2. ⏳ Choose a backend hosting provider
3. ⏳ Deploy backend
4. ⏳ Connect frontend to deployed backend
5. ✅ Your app is live!

**Good luck with your deployment! 🚀**

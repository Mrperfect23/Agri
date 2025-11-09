# 🔍 Registration Button Fix - Testing Guide

## Quick Test Steps

### Step 1: Open Browser DevTools
1. Open browser at: `http://localhost:3000`
2. Press **F12** to open DevTools
3. Go to **Console** tab
4. Go to **Network** tab

### Step 2: Try Registration
1. Click **Register** in navbar
2. Fill in the form with test data:
   - Username: `testuser2025`
   - Email: `test@test.com`
   - Password: `password123`
   - First Name: `Test`
   - Last Name: `User`
3. Click **Register** button
4. Watch the Network tab and Console for errors

### Step 3: Check for Errors

**Common Issues:**

#### Error: "Network Error" or "Failed to fetch"
**Cause:** Backend not running or wrong API URL
**Fix:**
```powershell
# Check backend is running
# Should see: Starting development server at http://127.0.0.1:8000/
```

#### Error: "CORS policy" or "Access-Control-Allow-Origin"
**Cause:** CORS configuration issue
**Fix:** Already configured in settings.py (should work)

#### Error: 400/500 response
**Cause:** API endpoint issue
**Check:** Network tab → Click the failed request → Response tab

### Step 4: Test API Directly

Open in browser or use PowerShell:

**Check API Health:**
```
http://localhost:8000/api/health/
```

Should return:
```json
{
  "status": "healthy",
  "message": "Smart AgriAdvisor API is running"
}
```

**Test Registration (PowerShell):**
```powershell
$body = @{
    username='testuser2025'
    email='test@test.com'
    password='password123'
    first_name='Test'
    last_name='User'
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:8000/api/register/ -Method POST -Body $body -ContentType 'application/json' -UseBasicParsing
```

Should return Status: 201 Created

## Current Server Status

✅ **Backend:** Running on `http://localhost:8000`
✅ **Frontend:** Running on `http://localhost:3000`

## Troubleshooting Checklist

- [ ] Backend server running on port 8000?
- [ ] Frontend server running on port 3000?
- [ ] Browser opened to `http://localhost:3000`?
- [ ] No errors in browser console?
- [ ] Network tab shows request to `/api/register/`?
- [ ] `.env` file in frontend has `REACT_APP_API_URL=http://localhost:8000/api`?

## If Registration Still Fails

### Check Frontend .env
File: `d:\Agri\frontend\.env`
Should contain:
```
REACT_APP_API_URL=http://localhost:8000/api
```

### Restart Frontend
```powershell
# Stop frontend (Ctrl+C in terminal)
# Then restart:
cd d:\Agri\frontend
npm start
```

### Clear Browser Cache
1. Press F12
2. Right-click Reload button
3. Select "Empty Cache and Hard Reload"

## Quick Debug Commands

```powershell
# Test backend health
curl http://localhost:8000/api/health/

# Check what's running on port 8000
netstat -ano | findstr :8000

# Check what's running on port 3000
netstat -ano | findstr :3000
```

## What to Look For

When you click Register:
1. **Network Tab** should show:
   - Request to: `http://localhost:8000/api/register/`
   - Method: POST
   - Status: 201 (success) or error code

2. **Console Tab** should show:
   - No red errors
   - Or specific error message

3. **Response:**
   - Success: User data + tokens
   - Error: Error message

---

**Try the registration now and check the browser console for specific errors!**

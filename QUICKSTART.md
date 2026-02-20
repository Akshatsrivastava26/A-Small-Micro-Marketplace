# ⚡ Quick Start Guide

Get the Micro Marketplace running in 5 minutes!

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- ✅ Node.js (v16+) installed → [Download](https://nodejs.org/)
- ✅ MongoDB running → [Install](https://www.mongodb.com/try/download/community) or use [Atlas](https://www.mongodb.com/cloud/atlas)
- ✅ npm or yarn installed (comes with Node.js)
- ✅ Expo CLI (for mobile) → `npm install -g expo-cli`

## 🚀 5-Minute Setup

### Step 1: Install All Dependencies (2 minutes)

Open **3 terminals** in the Project folder:

**Terminal 1 - Backend:**
```bash
cd backend
npm install
```

**Terminal 2 - Web:**
```bash
cd web
npm install
```

**Terminal 3 - Mobile:**
```bash
cd mobile
npm install
```

### Step 2: Setup Environment Variables (1 minute)

**Backend** - Create `backend/.env`:
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/marketplace
JWT_SECRET=my_secret_key_123
JWT_EXPIRE=7d
NODE_ENV=development
```

**Web** - Create `web/.env`:
```bash
cd web
cp .env.example .env
```

Content should be:
```env
VITE_API_URL=http://localhost:5000/api
```

**Mobile** - Edit `mobile/src/api/axios.js`:
```javascript
// Line 9 - Choose based on your setup:
const API_URL = 'http://10.0.2.2:5000/api'; // ✅ Android Emulator
// const API_URL = 'http://localhost:5000/api'; // iOS Simulator  
// const API_URL = 'http://YOUR_IP:5000/api'; // Physical Device
```

### Step 3: Seed Database (30 seconds)

In the **backend terminal**:
```bash
npm run seed
```

You should see:
```
✅ MongoDB Connected
🗑️  Cleared existing data
✅ 2 users created
✅ 10 products created

📝 Demo Credentials:
User 1 - Email: john@example.com | Password: password123
User 2 - Email: jane@example.com | Password: password123

✅ Database seeded successfully!
```

### Step 4: Run Everything (1 minute)

**Terminal 1 - Backend:**
```bash
npm run dev
```
✅ Server running on http://localhost:5000

**Terminal 2 - Web:**
```bash
npm run dev
```
✅ Web app running on http://localhost:3000

**Terminal 3 - Mobile:**
```bash
npm start
```
✅ Expo DevTools opened, scan QR code

### Step 5: Login & Explore (30 seconds)

**Web App:**
1. Open http://localhost:3000
2. Click "Login"
3. Use demo credentials:
   - Email: `john@example.com`
   - Password: `password123`
4. ✨ You're in!

**Mobile App:**
1. Install **Expo Go** on your phone
2. Scan QR code from terminal
3. Tap "Use Demo Login" button
4. ✨ You're in!

## 🎉 What You Can Do Now

### Web App
- ✅ Browse 10 products
- ✅ Search for products
- ✅ View product details
- ✅ Add to favorites ❤️
- ✅ View favorites page
- ✅ Logout/Login

### Mobile App
- ✅ Infinite scroll products
- ✅ Pull to refresh
- ✅ Search products
- ✅ View product details
- ✅ Add to favorites ❤️
- ✅ Tab navigation
- ✅ Logout/Login

## 🔧 Troubleshooting

### MongoDB Not Running?

**Option 1: Start Local MongoDB**
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Option 2: Use MongoDB Atlas (Cloud - Free)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update `MONGODB_URI` in `backend/.env`

### Port 5000 Already in Use?

**Windows:**
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -i :5000
kill -9 <PID>
```

Or change PORT in `backend/.env` to 5001

### Mobile App Can't Connect?

**Check API URL:**
```javascript
// mobile/src/api/axios.js

// Android Emulator (default)
const API_URL = 'http://10.0.2.2:5000/api';

// iOS Simulator
const API_URL = 'http://localhost:5000/api';

// Physical Device - Find your IP:
// Windows: ipconfig
// Mac/Linux: ifconfig
const API_URL = 'http://192.168.1.XXX:5000/api';
```

**Make sure:**
- Backend is running
- Device is on same WiFi network
- Windows Firewall allows connections

### Web App Shows Errors?

1. Check backend is running on port 5000
2. Check `web/.env` has correct API_URL
3. Clear browser cache
4. Check browser console for errors

## 📝 Next Steps

### 1. Test the API
```bash
# Health check
curl http://localhost:5000/api/health

# Get products
curl http://localhost:5000/api/products

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### 2. Explore the Code
- **Backend**: Check `backend/README.md`
- **Web**: Check `web/README.md`
- **Mobile**: Check `mobile/README.md`

### 3. Make Changes
- Add new product fields
- Customize UI colors
- Add new features
- Deploy to production

### 4. Deploy (Optional)
- **Backend**: Heroku, Railway, AWS
- **Web**: Vercel, Netlify
- **Mobile**: Expo EAS Build

## 📚 Useful Commands

### Backend
```bash
npm run dev      # Development with auto-reload
npm start        # Production mode
npm run seed     # Seed database
```

### Web
```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
```

### Mobile
```bash
npm start        # Start Expo
npm run android  # Open Android
npm run ios      # Open iOS (macOS only)
```

## 🎯 Demo Users

| Name       | Email              | Password    |
|------------|-------------------|-------------|
| John Doe   | john@example.com  | password123 |
| Jane Smith | jane@example.com  | password123 |

## 🆘 Need Help?

1. Check README.md files in each folder
2. Check FOLDER_STRUCTURE.md
3. Read full API documentation in main README.md
4. Check backend logs in terminal
5. Check browser console (F12)
6. Check Expo logs in terminal

## ✅ Success Checklist

After setup, you should have:

- ✅ Backend running on http://localhost:5000
- ✅ Web app running on http://localhost:3000
- ✅ Mobile app in Expo Go
- ✅ Can login with demo credentials
- ✅ Can see 10 products
- ✅ Can search products
- ✅ Can add to favorites
- ✅ Can view favorites

## 🎊 You're All Set!

Everything is running! Now you can:
- Explore the features
- Modify the code
- Add new functionality
- Deploy to production
- Build amazing things! 🚀

---

**Having issues? Don't give up! Check the troubleshooting section or README files.** 💪

# 💻 Commands Cheat Sheet

Quick reference for all commands needed to work with the Micro Marketplace project.

## 📦 Installation Commands

### Backend
```bash
cd backend
npm install
```

### Web
```bash
cd web
npm install
```

### Mobile
```bash
cd mobile
npm install

# Install Expo CLI globally (one-time)
npm install -g expo-cli
```

---

## 🏃 Running Commands

### Backend (Port 5000)
```bash
cd backend

# Development mode (auto-reload with nodemon)
npm run dev

# Production mode
npm start

# Seed database with demo data
npm run seed
```

### Web (Port 3000)
```bash
cd web

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Mobile
```bash
cd mobile

# Start Expo development server
npm start

# Run on Android emulator
npm run android

# Run on iOS simulator (macOS only)
npm run ios

# Run on web browser
npm run web
```

---

## 🗄️ Database Commands

### MongoDB Local
```bash
# Start MongoDB
mongod

# Stop MongoDB
# Press Ctrl+C in the mongod terminal

# Windows - Start as service
net start MongoDB

# Windows - Stop service
net stop MongoDB

# macOS - Start with Homebrew
brew services start mongodb-community

# macOS - Stop with Homebrew
brew services stop mongodb-community

# Linux - Start
sudo systemctl start mongod

# Linux - Stop
sudo systemctl stop mongod

# Check if MongoDB is running
mongo --eval "db.adminCommand('ping')"
```

### Database Operations
```bash
# Connect to MongoDB shell
mongo

# List databases
show dbs

# Use marketplace database
use marketplace

# List collections
show collections

# View all users
db.users.find().pretty()

# View all products
db.products.find().pretty()

# Count documents
db.products.countDocuments()
db.users.countDocuments()

# Delete all data
db.users.deleteMany({})
db.products.deleteMany({})

# Drop database
db.dropDatabase()
```

---

## 🧪 Testing Commands

### API Testing with curl

#### Health Check
```bash
curl http://localhost:5000/api/health
```

#### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"john@example.com\",\"password\":\"password123\"}"
```

#### Get Products
```bash
curl http://localhost:5000/api/products
```

#### Get Products with Search
```bash
curl "http://localhost:5000/api/products?search=wireless"
```

#### Get Single Product
```bash
curl http://localhost:5000/api/products/PRODUCT_ID
```

#### Create Product (with auth)
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"title\":\"New Product\",\"price\":99.99,\"description\":\"Description\",\"image\":\"https://example.com/image.jpg\"}"
```

#### Add to Favorites
```bash
curl -X POST http://localhost:5000/api/products/PRODUCT_ID/favorite \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Get Favorites
```bash
curl http://localhost:5000/api/products/favorites \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🔧 Troubleshooting Commands

### Check Ports
```powershell
# Windows - Check if port is in use
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Kill process by PID
taskkill /PID <PID> /F
```

```bash
# macOS/Linux - Check if port is in use
lsof -i :5000
lsof -i :3000

# Kill process by PID
kill -9 <PID>
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Remove node_modules and Reinstall
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Web
cd web
rm -rf node_modules package-lock.json
npm install

# Mobile
cd mobile
rm -rf node_modules package-lock.json
npm install
```

### Expo Troubleshooting
```bash
# Clear Expo cache
expo start -c

# Reset Expo project
expo start --clear

# Update Expo CLI
npm install -g expo-cli@latest
```

---

## 🌐 Network Commands

### Find Your Local IP

**Windows:**
```powershell
ipconfig
# Look for "IPv4 Address" under your active network adapter
```

**macOS:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Linux:**
```bash
hostname -I
```

### Test Network Connectivity
```bash
# Ping backend from mobile device
ping YOUR_COMPUTER_IP

# Test backend API from mobile
curl http://YOUR_COMPUTER_IP:5000/api/health
```

---

## 📋 Git Commands

### Initialize Git
```bash
cd Project
git init
```

### Add All Files
```bash
git add .
```

### Commit
```bash
git commit -m "Initial commit: Complete marketplace application"
```

### Push to GitHub
```bash
# Create repo on GitHub first, then:
git remote add origin https://github.com/yourusername/marketplace.git
git branch -M main
git push -u origin main
```

### Check Status
```bash
git status
```

### View Changes
```bash
git diff
```

---

## 🔍 Inspection Commands

### Check Node Version
```bash
node --version
node -v
```

### Check npm Version
```bash
npm --version
npm -v
```

### Check Installed Packages
```bash
# In any project folder
npm list

# Check specific package
npm list express
npm list react
```

### Check for Outdated Packages
```bash
npm outdated
```

### Update Packages
```bash
# Update all packages
npm update

# Update specific package
npm update express
```

---

## 📊 Monitoring Commands

### View Backend Logs
```bash
cd backend
npm run dev
# Logs will appear in terminal
```

### View Web Build Size
```bash
cd web
npm run build
# Check dist folder size
```

### View Mobile Bundle Size
```bash
cd mobile
expo start
# Check metro bundler output
```

---

## 🧹 Cleanup Commands

### Remove node_modules
```bash
# Backend
rm -rf backend/node_modules

# Web
rm -rf web/node_modules

# Mobile
rm -rf mobile/node_modules

# All at once (from root)
rm -rf backend/node_modules web/node_modules mobile/node_modules
```

### Remove Build Files
```bash
# Web
rm -rf web/dist

# Mobile
rm -rf mobile/.expo
```

### Remove Lock Files
```bash
rm backend/package-lock.json
rm web/package-lock.json
rm mobile/package-lock.json
```

---

## 🚀 Production Commands

### Build Web for Production
```bash
cd web
npm run build
# Files will be in dist/ folder
```

### Build Mobile for Production
```bash
cd mobile

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Build for both
eas build --platform all
```

---

## 📝 Environment Commands

### Copy Environment Files
```bash
# Backend
cp backend/.env.example backend/.env

# Web
cp web/.env.example web/.env
```

### Edit Environment Files
```bash
# Windows
notepad backend\.env

# macOS/Linux
nano backend/.env
# or
vim backend/.env
```

---

## 🔐 Security Commands

### Generate JWT Secret
```bash
# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# OpenSSL
openssl rand -hex 32
```

---

## 📦 Package Management

### Install Specific Package
```bash
# Backend
cd backend
npm install package-name

# Web
cd web
npm install package-name

# Mobile
cd mobile
npm install package-name
```

### Install as Dev Dependency
```bash
npm install --save-dev package-name
```

### Uninstall Package
```bash
npm uninstall package-name
```

### View Package Info
```bash
npm info package-name
```

---

## 🎯 Quick Commands Summary

### Start Everything (3 Terminals)
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd web && npm run dev

# Terminal 3
cd mobile && npm start
```

### Fresh Install Everything
```bash
cd backend && npm install && cd ../web && npm install && cd ../mobile && npm install
```

### Seed and Run Backend
```bash
cd backend && npm run seed && npm run dev
```

---

## 🔗 Useful Links

- **Backend**: http://localhost:5000
- **Backend API**: http://localhost:5000/api
- **Backend Health**: http://localhost:5000/api/health
- **Web App**: http://localhost:3000
- **Expo DevTools**: http://localhost:19002

---

## 💡 Pro Tips

### 1. Run Multiple Commands
```bash
# Run seed and start in one command
cd backend && npm run seed && npm run dev

# Install and run
cd web && npm install && npm run dev
```

### 2. Background Processes
```bash
# Windows - Start process in background (PowerShell)
Start-Process -NoNewWindow npm "run dev"

# macOS/Linux - Start process in background
npm run dev &
```

### 3. View All Running Processes
```bash
# Windows
Get-Process | Where-Object {$_.ProcessName -like "*node*"}

# macOS/Linux
ps aux | grep node
```

### 4. Stop All Node Processes
```bash
# Windows
taskkill /F /IM node.exe

# macOS/Linux
killall node
```

---

**Keep this cheat sheet handy! 📌**

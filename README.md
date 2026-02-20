# 🛍️ Micro Marketplace - Full Stack Application

A complete production-ready marketplace application with backend API, web frontend, and mobile app.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Detailed Setup](#detailed-setup)
- [API Documentation](#api-documentation)
- [Demo Credentials](#demo-credentials)
- [Features](#features)
- [Screenshots](#screenshots)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Overview

Micro Marketplace is a full-stack e-commerce platform that allows users to browse products, search, add items to favorites, and manage their account. Built with modern technologies for optimal performance and user experience.

### Key Features

- 🔐 **JWT Authentication** - Secure user registration and login
- 🛒 **Product Management** - CRUD operations for products
- 🔍 **Search & Filter** - Real-time product search with pagination
- ❤️ **Favorites System** - Save and manage favorite products
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Modern UI** - Beautiful animations with Framer Motion
- 🚀 **Fast Performance** - Optimized for speed with Vite and React Native

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (jsonwebtoken)
- **Security:** bcryptjs for password hashing
- **Validation:** express-validator
- **CORS:** Enabled for cross-origin requests

### Web Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios
- **Animations:** Framer Motion
- **State Management:** Context API

### Mobile App
- **Framework:** React Native
- **Platform:** Expo
- **Navigation:** React Navigation (Stack + Bottom Tabs)
- **HTTP Client:** Axios
- **Storage:** AsyncStorage
- **UI:** Native Components

## 📁 Project Structure

```
Project/
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   └── productController.js # Product CRUD & favorites
│   ├── middleware/
│   │   ├── auth.js            # JWT middleware
│   │   └── errorHandler.js    # Error handling
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Product.js         # Product schema
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   └── productRoutes.js   # Product endpoints
│   ├── seed/
│   │   └── index.js           # Database seeder
│   ├── .env.example
│   ├── app.js                 # Express app
│   ├── server.js              # Server entry point
│   ├── package.json
│   └── README.md
│
├── web/                        # React + Vite Web App
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js       # Axios config
│   │   │   └── index.js       # API calls
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ProductList.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   └── Favorites.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
│
├── mobile/                     # React Native + Expo App
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js       # Axios config
│   │   │   └── index.js       # API calls
│   │   ├── components/
│   │   │   ├── ProductCard.js
│   │   │   └── LoadingSpinner.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   └── screens/
│   │       ├── LoginScreen.js
│   │       ├── ProductListScreen.js
│   │       ├── ProductDetailScreen.js
│   │       └── FavoritesScreen.js
│   ├── App.js
│   ├── app.json
│   ├── package.json
│   └── README.md
│
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or Atlas URI)
- npm or yarn
- Expo CLI (for mobile app)

### 1. Clone & Install

```bash
# Clone the repository
git clone <your-repo-url>
cd Project

# Install backend dependencies
cd backend
npm install

# Install web dependencies
cd ../web
npm install

# Install mobile dependencies
cd ../mobile
npm install
```

### 2. Setup Environment Variables

**Backend** (`backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/marketplace
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Web** (`web/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

**Mobile** (`mobile/src/api/axios.js`):
```javascript
// Update API_URL based on your setup
const API_URL = 'http://10.0.2.2:5000/api'; // Android Emulator
// const API_URL = 'http://localhost:5000/api'; // iOS Simulator
// const API_URL = 'http://YOUR_LOCAL_IP:5000/api'; // Physical Device
```

### 3. Seed Database

```bash
cd backend
npm run seed
```

This will create:
- 2 demo users
- 10 sample products

### 4. Run Applications

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Web App:**
```bash
cd web
npm run dev
```
Web app will run on `http://localhost:3000`

**Terminal 3 - Mobile App:**
```bash
cd mobile
npm start
```
Scan QR code with Expo Go app

## 📖 Detailed Setup

### Backend Setup

1. **Install MongoDB:**
   - **Local:** Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - **Cloud:** Use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)

2. **Configure Environment:**
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Install Dependencies:**
   ```bash
   npm install
   ```

4. **Seed Database:**
   ```bash
   npm run seed
   ```

5. **Start Server:**
   ```bash
   # Development mode (auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

### Web App Setup

1. **Configure Environment:**
   ```bash
   cd web
   cp .env.example .env
   # Edit .env with your API URL
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```

4. **Build for Production:**
   ```bash
   npm run build
   npm run preview
   ```

### Mobile App Setup

1. **Install Expo CLI:**
   ```bash
   npm install -g expo-cli
   ```

2. **Configure API URL:**
   Edit `mobile/src/api/axios.js` and update `API_URL`:
   
   - **Android Emulator:** `http://10.0.2.2:5000/api`
   - **iOS Simulator:** `http://localhost:5000/api`
   - **Physical Device:** `http://YOUR_LOCAL_IP:5000/api`

3. **Install Dependencies:**
   ```bash
   cd mobile
   npm install
   ```

4. **Start Expo:**
   ```bash
   npm start
   ```

5. **Run on Device:**
   - Install **Expo Go** from App Store or Play Store
   - Scan QR code from terminal
   - Make sure device is on same network as your computer

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer {token}
```

### Product Endpoints

#### Get All Products
```http
GET /products?search=wireless&page=1&limit=10
```

**Query Parameters:**
- `search` (optional): Search term for title/description
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response:**
```json
{
  "success": true,
  "count": 10,
  "total": 10,
  "totalPages": 1,
  "currentPage": 1,
  "data": [
    {
      "_id": "product_id",
      "title": "Wireless Headphones",
      "price": 79.99,
      "description": "Premium headphones...",
      "image": "https://...",
      "createdAt": "2026-02-20T...",
      "updatedAt": "2026-02-20T..."
    }
  ]
}
```

#### Get Single Product
```http
GET /products/:id
```

#### Create Product
```http
POST /products
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Product Name",
  "price": 99.99,
  "description": "Product description",
  "image": "https://example.com/image.jpg"
}
```

#### Update Product
```http
PUT /products/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Name",
  "price": 89.99
}
```

#### Delete Product
```http
DELETE /products/:id
Authorization: Bearer {token}
```

### Favorites Endpoints

#### Add to Favorites
```http
POST /products/:id/favorite
Authorization: Bearer {token}
```

#### Remove from Favorites
```http
DELETE /products/:id/favorite
Authorization: Bearer {token}
```

#### Get User Favorites
```http
GET /products/favorites
Authorization: Bearer {token}
```

## 🔑 Demo Credentials

After seeding the database, use these credentials to login:

**User 1:**
- Email: `john@example.com`
- Password: `password123`

**User 2:**
- Email: `jane@example.com`
- Password: `password123`

## ✨ Features

### Authentication
- ✅ User registration with validation
- ✅ Secure login with JWT
- ✅ Password hashing with bcrypt
- ✅ Protected routes
- ✅ Persistent sessions

### Products
- ✅ Browse all products
- ✅ Search products by title/description
- ✅ Pagination for large datasets
- ✅ View product details
- ✅ Create, update, delete products (authenticated)
- ✅ Product images from Unsplash

### Favorites
- ✅ Add products to favorites
- ✅ Remove from favorites
- ✅ View all favorites
- ✅ Persistent favorites per user
- ✅ Real-time UI updates

### User Experience
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations
- ✅ Loading states
- ✅ Error handling
- ✅ Pull to refresh (mobile)
- ✅ Infinite scroll (mobile)
- ✅ Tab navigation (mobile)

## 🎨 Screenshots

*[Add screenshots of your application here]*

### Web Application
- Login Page
- Product List
- Product Detail
- Favorites

### Mobile Application
- Login Screen
- Product List
- Product Detail
- Favorites Tab

## 🚢 Deployment

### Backend Deployment

**Option 1: Heroku**
```bash
# Login to Heroku
heroku login

# Create app
heroku create marketplace-api

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret

# Deploy
git push heroku main
```

**Option 2: Railway**
1. Connect GitHub repository
2. Add environment variables
3. Deploy automatically

**Option 3: AWS/Azure/GCP**
- Use PM2 for process management
- Configure reverse proxy (Nginx)
- Set up SSL certificate

### Web Deployment

**Option 1: Vercel**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd web
vercel
```

**Option 2: Netlify**
```bash
# Build
npm run build

# Deploy dist folder via Netlify UI or CLI
```

**Option 3: GitHub Pages**
```bash
npm run build
# Deploy dist folder
```

### Mobile Deployment

**Option 1: Expo EAS Build**
```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Configure
eas build:configure

# Build
eas build --platform android
eas build --platform ios
```

**Option 2: App Store / Play Store**
1. Build production APK/IPA
2. Create developer accounts
3. Submit for review

## 🧪 Testing

### Backend Testing
```bash
cd backend

# Test health endpoint
curl http://localhost:5000/api/health

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Test products
curl http://localhost:5000/api/products
```

### Web Testing
1. Open `http://localhost:3000`
2. Test login with demo credentials
3. Browse products
4. Search functionality
5. Add to favorites
6. View favorites page

### Mobile Testing
1. Launch app in Expo Go
2. Test login flow
3. Browse products with infinite scroll
4. Test product details
5. Add/remove favorites
6. Test pull to refresh

## 🔧 Troubleshooting

### Backend Issues

**MongoDB Connection Failed:**
- Check if MongoDB is running: `mongod` or check Atlas connection
- Verify MONGODB_URI in .env
- Check firewall settings

**Port Already in Use:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Web Issues

**API Connection Failed:**
- Verify backend is running
- Check VITE_API_URL in .env
- Check browser console for CORS errors

**Build Errors:**
```bash
# Clear cache
rm -rf node_modules
npm install
```

### Mobile Issues

**Cannot Connect to API:**
- Check API_URL in src/api/axios.js
- Verify device/emulator is on same network
- Check firewall settings
- Use correct IP for physical devices

**Expo Start Issues:**
```bash
# Clear cache
expo start -c
```

## 📝 Best Practices

### Security
- ✅ Environment variables for sensitive data
- ✅ JWT tokens for authentication
- ✅ Password hashing with bcrypt
- ✅ Input validation
- ✅ CORS configuration
- ❌ Never commit .env files
- ❌ Never expose API keys

### Code Quality
- ✅ Clean code structure
- ✅ MVC pattern in backend
- ✅ Component-based frontend
- ✅ Reusable components
- ✅ Error handling
- ✅ Comments for complex logic

### Performance
- ✅ Pagination for large datasets
- ✅ Image optimization
- ✅ Lazy loading
- ✅ Database indexing
- ✅ API response caching (future)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Built with ❤️ by a Senior Full-Stack Engineer

## 🙏 Acknowledgments

- [React](https://reactjs.org/)
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Unsplash](https://unsplash.com/) for product images

## 📞 Support

If you have any questions or need help, please:
- Open an issue
- Contact via email
- Check documentation

---

**Happy Coding! 🚀**

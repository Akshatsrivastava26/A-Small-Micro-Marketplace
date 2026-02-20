# Micro Marketplace - Mobile App

React Native mobile application built with Expo for the Micro Marketplace platform.

## 🚀 Features

- **User Authentication**: Login and registration with JWT
- **Product Browsing**: Infinite scroll product list with search
- **Product Details**: View detailed product information
- **Favorites**: Add/remove products to/from favorites
- **Tab Navigation**: Easy navigation between Products and Favorites
- **Pull to Refresh**: Refresh data with pull gesture
- **Native Experience**: Optimized for iOS and Android

## 📦 Tech Stack

- React Native
- Expo
- React Navigation (Native Stack & Bottom Tabs)
- Axios (HTTP client)
- AsyncStorage (Data persistence)

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Update API URL in `src/api/axios.js`:
```javascript
// For Android Emulator
const API_URL = 'http://10.0.2.2:5000/api';

// For iOS Simulator
const API_URL = 'http://localhost:5000/api';

// For Physical Device (replace with your computer's IP)
const API_URL = 'http://192.168.1.x:5000/api';
```

3. Start the development server:
```bash
# Start Expo
npm start

# Or directly on Android
npm run android

# Or directly on iOS
npm run ios
```

## 📱 Running on Devices

### Android Emulator
1. Make sure Android Studio is installed with an emulator
2. Run `npm run android`
3. API URL should be `http://10.0.2.2:5000/api`

### iOS Simulator (macOS only)
1. Make sure Xcode is installed
2. Run `npm run ios`
3. API URL should be `http://localhost:5000/api`

### Physical Device
1. Install Expo Go app from App Store or Play Store
2. Scan QR code from `npm start`
3. Update API URL to your computer's local IP address
4. Make sure device is on the same network as your computer

### Finding Your Local IP Address:
**Windows:**
```bash
ipconfig
# Look for IPv4 Address under your active network adapter
```

**macOS/Linux:**
```bash
ifconfig
# Look for inet under your active network adapter
```

## 📝 Demo Credentials

**User 1:**
- Email: `john@example.com`
- Password: `password123`

**User 2:**
- Email: `jane@example.com`
- Password: `password123`

## 📁 Project Structure

```
mobile/
├── src/
│   ├── api/
│   │   ├── axios.js          # Axios configuration
│   │   └── index.js          # API calls
│   ├── components/
│   │   ├── ProductCard.js    # Product card component
│   │   └── LoadingSpinner.js # Loading indicator
│   ├── context/
│   │   └── AuthContext.js    # Authentication context
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── ProductListScreen.js
│   │   ├── ProductDetailScreen.js
│   │   └── FavoritesScreen.js
├── assets/                    # Images and icons
├── App.js                     # Main app component
├── app.json                   # Expo configuration
├── package.json
└── babel.config.js
```

## 🎨 Features Overview

### Authentication
- **Login/Register**: Secure authentication with JWT
- **Demo Login**: Quick access with pre-filled credentials
- **Persistent Auth**: Stay logged in using AsyncStorage

### Products
- **Product List**: Scrollable list with infinite loading
- **Search**: Search products by title or description
- **Product Cards**: Beautiful cards with images and prices
- **Product Details**: Full product information screen
- **Pull to Refresh**: Refresh data with pull gesture

### Favorites
- **Add to Favorites**: Save products for later
- **Remove from Favorites**: Manage saved products
- **Favorites Tab**: Dedicated screen for favorites
- **Real-time Updates**: Instant UI updates

### Navigation
- **Tab Navigation**: Switch between Products and Favorites
- **Stack Navigation**: Navigate to product details
- **Safe Area**: Proper handling of device notches and home indicators

## 🔒 Security

- JWT tokens stored securely in AsyncStorage
- Automatic token attachment to API requests
- Automatic logout on 401 errors
- Protected routes with authentication check

## 🧪 Testing the Application

1. Make sure the backend is running on your local machine
2. Update the API_URL in `src/api/axios.js` with correct address
3. Start Expo: `npm start`
4. Scan QR code with Expo Go app
5. Login with demo credentials

## 📊 Network Configuration

### Backend Must Allow CORS
Make sure your backend allows requests from mobile devices:
```javascript
// backend/app.js
app.use(cors()); // Allow all origins for development
```

### Firewall Settings
Make sure your firewall allows incoming connections on port 5000.

## 🐛 Troubleshooting

### Cannot Connect to API
- Check API_URL matches your setup
- Verify backend is running
- Ensure device/emulator is on same network
- Check firewall settings

### Login Not Working
- Verify backend is seeded with demo users
- Check network connectivity
- Look for errors in Expo console

### Images Not Loading
- Check image URLs are valid
- Verify internet connection
- Check CORS settings on image hosts

## 📄 License

MIT

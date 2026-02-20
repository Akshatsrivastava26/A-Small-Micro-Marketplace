# Micro Marketplace - Web Application

Modern React web application built with Vite and Tailwind CSS for the Micro Marketplace platform.

## 🚀 Features

- **User Authentication**: Login and registration with JWT
- **Product Browsing**: Search and paginate through products
- **Product Details**: View detailed product information
- **Favorites**: Add/remove products to/from favorites
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Smooth Animations**: Framer Motion animations for enhanced UX
- **Protected Routes**: Route protection for authenticated users

## 📦 Tech Stack

- React 18
- Vite (Build tool)
- React Router DOM (Routing)
- Tailwind CSS (Styling)
- Framer Motion (Animations)
- Axios (HTTP client)

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your API URL:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 📝 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 🎨 Features Overview

### Authentication
- **Login Page**: Secure login with email and password
- **Register Page**: Create new account with validation
- **Demo Credentials**: 
  - Email: `john@example.com`
  - Password: `password123`

### Products
- **Product List**: Grid view with search and pagination
- **Product Cards**: Animated cards with hover effects
- **Product Details**: Full product information and images
- **Search**: Real-time product search
- **Pagination**: Navigate through product pages

### Favorites
- **Add to Favorites**: Save products for later
- **Remove from Favorites**: Manage saved products
- **Favorites Page**: View all saved products
- **Protected Feature**: Requires authentication

## 📁 Project Structure

```
web/
├── public/
├── src/
│   ├── api/
│   │   ├── axios.js          # Axios configuration
│   │   └── index.js          # API calls
│   ├── components/
│   │   ├── Layout.jsx        # Main layout with navbar
│   │   ├── ProductCard.jsx   # Product card component
│   │   ├── Pagination.jsx    # Pagination component
│   │   ├── LoadingSpinner.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx   # Authentication context
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductDetail.jsx
│   │   └── Favorites.jsx
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🎨 UI/UX Features

- **Responsive Design**: Works on mobile, tablet, and desktop
- **Dark Mode Ready**: Easy to implement with Tailwind
- **Animations**: Smooth transitions with Framer Motion
- **Loading States**: Spinner for async operations
- **Error Handling**: User-friendly error messages
- **Form Validation**: Client-side validation

## 🔒 Security

- JWT tokens stored in localStorage
- Protected routes with authentication check
- Automatic token attachment to API requests
- Automatic redirect on 401 errors

## 🧪 Testing the Application

1. Make sure the backend is running on `http://localhost:5000`
2. Start the web app: `npm run dev`
3. Open `http://localhost:3000` in your browser
4. Login with demo credentials:
   - Email: `john@example.com`
   - Password: `password123`

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Key Components

### AuthContext
Manages authentication state globally:
- Login/Register/Logout functions
- User state management
- Token management

### Protected Routes
Wraps routes that require authentication:
- Checks authentication status
- Redirects to login if not authenticated
- Shows loading state

### Product Card
Reusable component for displaying products:
- Hover animations
- Favorite toggle
- Price display
- Image loading

## 📄 License

MIT

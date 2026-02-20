# 📂 Complete Folder Structure

```
Project/
│
├── 📁 backend/                                    # Node.js + Express Backend
│   ├── 📁 config/
│   │   └── 📄 db.js                              # MongoDB connection configuration
│   │
│   ├── 📁 controllers/
│   │   ├── 📄 authController.js                  # Authentication logic (register, login, getMe)
│   │   └── 📄 productController.js               # Product CRUD & favorites operations
│   │
│   ├── 📁 middleware/
│   │   ├── 📄 auth.js                            # JWT token verification middleware
│   │   └── 📄 errorHandler.js                    # Global error handling middleware
│   │
│   ├── 📁 models/
│   │   ├── 📄 User.js                            # User schema (name, email, password, favorites)
│   │   └── 📄 Product.js                         # Product schema (title, price, desc, image)
│   │
│   ├── 📁 routes/
│   │   ├── 📄 authRoutes.js                      # Auth endpoints with validation
│   │   └── 📄 productRoutes.js                   # Product endpoints with validation
│   │
│   ├── 📁 seed/
│   │   └── 📄 index.js                           # Database seeder (2 users, 10 products)
│   │
│   ├── 📄 .env.example                           # Environment variables template
│   ├── 📄 .gitignore                             # Git ignore rules
│   ├── 📄 app.js                                 # Express app configuration
│   ├── 📄 server.js                              # Server entry point
│   ├── 📄 package.json                           # Dependencies & scripts
│   └── 📄 README.md                              # Backend documentation
│
├── 📁 web/                                        # React + Vite Web Frontend
│   ├── 📁 public/
│   │
│   ├── 📁 src/
│   │   ├── 📁 api/
│   │   │   ├── 📄 axios.js                       # Axios instance with interceptors
│   │   │   └── 📄 index.js                       # API call functions
│   │   │
│   │   ├── 📁 components/
│   │   │   ├── 📄 Layout.jsx                     # Main layout with navbar & footer
│   │   │   ├── 📄 ProductCard.jsx                # Product card component
│   │   │   ├── 📄 Pagination.jsx                 # Pagination component
│   │   │   ├── 📄 LoadingSpinner.jsx             # Loading indicator
│   │   │   └── 📄 ProtectedRoute.jsx             # Route protection wrapper
│   │   │
│   │   ├── 📁 context/
│   │   │   └── 📄 AuthContext.jsx                # Authentication context provider
│   │   │
│   │   ├── 📁 pages/
│   │   │   ├── 📄 Login.jsx                      # Login page
│   │   │   ├── 📄 Register.jsx                   # Registration page
│   │   │   ├── 📄 ProductList.jsx                # Product listing with search
│   │   │   ├── 📄 ProductDetail.jsx              # Product detail page
│   │   │   └── 📄 Favorites.jsx                  # Favorites page
│   │   │
│   │   ├── 📄 App.jsx                            # Main app component with routing
│   │   ├── 📄 main.jsx                           # Application entry point
│   │   └── 📄 index.css                          # Global styles with Tailwind
│   │
│   ├── 📄 .env.example                           # Environment variables template
│   ├── 📄 .gitignore                             # Git ignore rules
│   ├── 📄 index.html                             # HTML template
│   ├── 📄 package.json                           # Dependencies & scripts
│   ├── 📄 vite.config.js                         # Vite configuration
│   ├── 📄 tailwind.config.js                     # Tailwind CSS configuration
│   ├── 📄 postcss.config.js                      # PostCSS configuration
│   └── 📄 README.md                              # Web app documentation
│
├── 📁 mobile/                                     # React Native + Expo Mobile App
│   ├── 📁 assets/
│   │
│   ├── 📁 src/
│   │   ├── 📁 api/
│   │   │   ├── 📄 axios.js                       # Axios instance with interceptors
│   │   │   └── 📄 index.js                       # API call functions
│   │   │
│   │   ├── 📁 components/
│   │   │   ├── 📄 ProductCard.js                 # Product card component
│   │   │   └── 📄 LoadingSpinner.js              # Loading indicator
│   │   │
│   │   ├── 📁 context/
│   │   │   └── 📄 AuthContext.js                 # Authentication context with AsyncStorage
│   │   │
│   │   └── 📁 screens/
│   │       ├── 📄 LoginScreen.js                 # Login/Register screen
│   │       ├── 📄 ProductListScreen.js           # Product list with infinite scroll
│   │       ├── 📄 ProductDetailScreen.js         # Product detail screen
│   │       └── 📄 FavoritesScreen.js             # Favorites screen
│   │
│   ├── 📄 .env.example                           # Environment variables template
│   ├── 📄 .gitignore                             # Git ignore rules
│   ├── 📄 App.js                                 # Main app with navigation
│   ├── 📄 app.json                               # Expo configuration
│   ├── 📄 babel.config.js                        # Babel configuration
│   ├── 📄 package.json                           # Dependencies & scripts
│   └── 📄 README.md                              # Mobile app documentation
│
├── 📄 .gitignore                                 # Root git ignore
├── 📄 LICENSE                                    # MIT License
└── 📄 README.md                                  # Main documentation

```

## 📊 File Count Summary

### Backend (16 files)
- Controllers: 2
- Models: 2
- Routes: 2
- Middleware: 2
- Config: 1
- Seed: 1
- Root files: 6

### Web Frontend (25 files)
- Pages: 5
- Components: 5
- API: 2
- Context: 1
- Root files: 12

### Mobile App (17 files)
- Screens: 4
- Components: 2
- API: 2
- Context: 1
- Root files: 8

**Total: 58 files** 🎉

## 🎯 Key Features by File

### Backend
- **authController.js**: Register, Login, Get Current User
- **productController.js**: CRUD products, Favorites (add/remove/get)
- **User.js**: User schema with bcrypt hashing
- **Product.js**: Product schema with text indexing
- **auth.js**: JWT verification middleware
- **seed/index.js**: Seeds 2 users + 10 products

### Web
- **AuthContext.jsx**: Global auth state with localStorage
- **ProductList.jsx**: Search + Pagination
- **ProductDetail.jsx**: Full product view with favorite toggle
- **Favorites.jsx**: User's saved products
- **Layout.jsx**: Navbar with logout, routing

### Mobile
- **AuthContext.js**: Global auth state with AsyncStorage
- **ProductListScreen.js**: Infinite scroll + Pull to refresh
- **ProductDetailScreen.js**: Native product view
- **FavoritesScreen.js**: Tab navigation to favorites
- **LoginScreen.js**: Combined login/register with demo button

## 🚀 How to Use

1. **Navigate to any folder:**
   ```bash
   cd backend    # For backend
   cd web        # For web app
   cd mobile     # For mobile app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   # Backend
   npm run dev

   # Web
   npm run dev

   # Mobile
   npm start
   ```

## 📝 Notes

- All folders have their own README.md with detailed documentation
- Environment variables are templated in .env.example files
- .gitignore files prevent sensitive data from being committed
- Clean MVC architecture in backend
- Component-based architecture in frontends
- Reusable components across the application

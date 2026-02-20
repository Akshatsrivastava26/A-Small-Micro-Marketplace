# Micro Marketplace - Backend API

RESTful API for the Micro Marketplace application built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Product Management**: CRUD operations for products
- **Search & Pagination**: Search products by title with pagination support
- **Favorites**: Add/remove products to/from user favorites
- **Validation**: Request validation using express-validator
- **Error Handling**: Centralized error handling middleware

## 📦 Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing
- express-validator for input validation

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/marketplace
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Seed the database:
```bash
npm run seed
```

5. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## 📝 Demo Credentials

After seeding, use these credentials to login:

**User 1:**
- Email: `john@example.com`
- Password: `password123`

**User 2:**
- Email: `jane@example.com`
- Password: `password123`

## 📚 API Documentation

Base URL: `http://localhost:5000/api`

### Authentication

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

**Response (201):**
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

**Response (200):**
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

### Products

#### Get All Products
```http
GET /products?search=wireless&page=1&limit=10
```

**Query Parameters:**
- `search` (optional): Search term for product title/description
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response (200):**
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
  "title": "Updated Product Name",
  "price": 89.99,
  "description": "Updated description",
  "image": "https://example.com/new-image.jpg"
}
```

#### Delete Product
```http
DELETE /products/:id
Authorization: Bearer {token}
```

### Favorites

#### Add to Favorites
```http
POST /products/:id/favorite
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product added to favorites",
  "data": ["product_id_1", "product_id_2"]
}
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

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "product_id",
      "title": "Product Name",
      "price": 99.99,
      "description": "Description",
      "image": "https://..."
    }
  ]
}
```

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   └── productController.js  # Product CRUD & favorites
├── middleware/
│   ├── auth.js              # JWT authentication middleware
│   └── errorHandler.js      # Global error handler
├── models/
│   ├── User.js              # User schema
│   └── Product.js           # Product schema
├── routes/
│   ├── authRoutes.js        # Auth routes
│   └── productRoutes.js     # Product routes
├── seed/
│   └── index.js             # Database seeder
├── .env.example             # Environment variables template
├── .gitignore
├── app.js                   # Express app configuration
├── server.js                # Server entry point
└── package.json
```

## 🔒 Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication
- Protected routes middleware
- Input validation and sanitization
- CORS enabled

## 🧪 Testing the API

Use tools like Postman, Insomnia, or curl to test the API endpoints.

Example with curl:
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get products
curl http://localhost:5000/api/products?search=wireless&page=1&limit=5
```

## 📄 License

MIT

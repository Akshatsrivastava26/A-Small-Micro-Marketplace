# 🧪 API Testing Guide

Complete guide to test all API endpoints using curl, Postman, or any HTTP client.

## 📋 Table of Contents

- [Setup](#setup)
- [Authentication Endpoints](#authentication-endpoints)
- [Product Endpoints](#product-endpoints)
- [Favorites Endpoints](#favorites-endpoints)
- [Postman Collection](#postman-collection)

## ⚙️ Setup

**Base URL:** `http://localhost:5000/api`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {your_jwt_token}  // For protected routes
```

## 🔐 Authentication Endpoints

### 1. Register New User

**Endpoint:** `POST /auth/register`

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Response (201 Created):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65f1a2b3c4d5e6f7g8h9i0j1",
    "name": "Test User",
    "email": "test@example.com"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

---

### 2. Login User

**Endpoint:** `POST /auth/login`

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 3. Get Current User

**Endpoint:** `GET /auth/me`  
**Auth Required:** ✅ Yes

**Request:**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "65f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "email": "john@example.com",
    "favorites": [
      {
        "_id": "65f1a2b3c4d5e6f7g8h9i0j2",
        "title": "Wireless Headphones",
        "price": 79.99,
        "description": "Premium headphones...",
        "image": "https://..."
      }
    ],
    "createdAt": "2026-02-20T10:30:00.000Z",
    "updatedAt": "2026-02-20T10:30:00.000Z"
  }
}
```

---

## 🛍️ Product Endpoints

### 1. Get All Products

**Endpoint:** `GET /products`  
**Auth Required:** ❌ No

**Query Parameters:**
- `search` (optional): Search term
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Request:**
```bash
# Get all products
curl http://localhost:5000/api/products

# With search
curl "http://localhost:5000/api/products?search=wireless"

# With pagination
curl "http://localhost:5000/api/products?page=2&limit=5"

# Combined
curl "http://localhost:5000/api/products?search=keyboard&page=1&limit=10"
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 10,
  "total": 10,
  "totalPages": 1,
  "currentPage": 1,
  "data": [
    {
      "_id": "65f1a2b3c4d5e6f7g8h9i0j2",
      "title": "Wireless Bluetooth Headphones",
      "price": 79.99,
      "description": "Premium noise-cancelling headphones with 30-hour battery life.",
      "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      "createdAt": "2026-02-20T10:00:00.000Z",
      "updatedAt": "2026-02-20T10:00:00.000Z"
    }
  ]
}
```

---

### 2. Get Single Product

**Endpoint:** `GET /products/:id`  
**Auth Required:** ❌ No

**Request:**
```bash
curl http://localhost:5000/api/products/65f1a2b3c4d5e6f7g8h9i0j2
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "65f1a2b3c4d5e6f7g8h9i0j2",
    "title": "Wireless Bluetooth Headphones",
    "price": 79.99,
    "description": "Premium noise-cancelling headphones with 30-hour battery life.",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    "createdAt": "2026-02-20T10:00:00.000Z",
    "updatedAt": "2026-02-20T10:00:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Product not found"
}
```

---

### 3. Create Product

**Endpoint:** `POST /products`  
**Auth Required:** ✅ Yes

**Request:**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "New Gaming Mouse",
    "price": 49.99,
    "description": "High-precision gaming mouse with RGB lighting",
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500"
  }'
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "_id": "65f1a2b3c4d5e6f7g8h9i0j3",
    "title": "New Gaming Mouse",
    "price": 49.99,
    "description": "High-precision gaming mouse with RGB lighting",
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
    "createdAt": "2026-02-20T11:00:00.000Z",
    "updatedAt": "2026-02-20T11:00:00.000Z"
  }
}
```

---

### 4. Update Product

**Endpoint:** `PUT /products/:id`  
**Auth Required:** ✅ Yes

**Request:**
```bash
curl -X PUT http://localhost:5000/api/products/65f1a2b3c4d5e6f7g8h9i0j3 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Updated Gaming Mouse",
    "price": 44.99
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "65f1a2b3c4d5e6f7g8h9i0j3",
    "title": "Updated Gaming Mouse",
    "price": 44.99,
    "description": "High-precision gaming mouse with RGB lighting",
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
    "createdAt": "2026-02-20T11:00:00.000Z",
    "updatedAt": "2026-02-20T11:15:00.000Z"
  }
}
```

---

### 5. Delete Product

**Endpoint:** `DELETE /products/:id`  
**Auth Required:** ✅ Yes

**Request:**
```bash
curl -X DELETE http://localhost:5000/api/products/65f1a2b3c4d5e6f7g8h9i0j3 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## ❤️ Favorites Endpoints

### 1. Add to Favorites

**Endpoint:** `POST /products/:id/favorite`  
**Auth Required:** ✅ Yes

**Request:**
```bash
curl -X POST http://localhost:5000/api/products/65f1a2b3c4d5e6f7g8h9i0j2/favorite \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product added to favorites",
  "data": [
    "65f1a2b3c4d5e6f7g8h9i0j2"
  ]
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Product already in favorites"
}
```

---

### 2. Remove from Favorites

**Endpoint:** `DELETE /products/:id/favorite`  
**Auth Required:** ✅ Yes

**Request:**
```bash
curl -X DELETE http://localhost:5000/api/products/65f1a2b3c4d5e6f7g8h9i0j2/favorite \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product removed from favorites",
  "data": []
}
```

---

### 3. Get User Favorites

**Endpoint:** `GET /products/favorites`  
**Auth Required:** ✅ Yes

**Request:**
```bash
curl http://localhost:5000/api/products/favorites \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "65f1a2b3c4d5e6f7g8h9i0j2",
      "title": "Wireless Bluetooth Headphones",
      "price": 79.99,
      "description": "Premium noise-cancelling headphones...",
      "image": "https://..."
    },
    {
      "_id": "65f1a2b3c4d5e6f7g8h9i0j4",
      "title": "Smart Watch Series 5",
      "price": 399.99,
      "description": "Advanced fitness tracking...",
      "image": "https://..."
    }
  ]
}
```

---

## 📮 Postman Collection

### Import to Postman

1. Create new collection "Micro Marketplace API"
2. Add environment variables:
   - `base_url`: `http://localhost:5000/api`
   - `token`: (empty, will be set after login)

3. Create folders:
   - Authentication
   - Products
   - Favorites

4. Add requests as shown above

### Environment Variables in Postman

```json
{
  "name": "Marketplace Local",
  "values": [
    {
      "key": "base_url",
      "value": "http://localhost:5000/api",
      "enabled": true
    },
    {
      "key": "token",
      "value": "",
      "enabled": true
    }
  ]
}
```

### Auto-set Token After Login

In the Login request, add this to "Tests" tab:

```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    pm.environment.set("token", response.token);
}
```

Then use `{{token}}` in Authorization headers:
```
Authorization: Bearer {{token}}
```

---

## 🧪 Testing Workflow

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Copy the token from response**

### 3. Set Token Variable
```bash
TOKEN="your_jwt_token_here"
```

### 4. Get Products
```bash
curl http://localhost:5000/api/products
```

### 5. Add to Favorites
```bash
curl -X POST http://localhost:5000/api/products/PRODUCT_ID/favorite \
  -H "Authorization: Bearer $TOKEN"
```

### 6. Get Favorites
```bash
curl http://localhost:5000/api/products/favorites \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🐛 Common Errors

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```
**Solution:** Include valid JWT token in Authorization header

### 400 Bad Request
```json
{
  "success": false,
  "errors": [
    {
      "msg": "Please provide a valid email",
      "param": "email"
    }
  ]
}
```
**Solution:** Check request body validation

### 404 Not Found
```json
{
  "success": false,
  "message": "Product not found"
}
```
**Solution:** Check if product ID exists

### 500 Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```
**Solution:** Check backend logs for details

---

## 📊 Testing Checklist

- ✅ Register new user
- ✅ Login with credentials
- ✅ Get current user info
- ✅ Get all products
- ✅ Search products
- ✅ Get single product
- ✅ Create product (authenticated)
- ✅ Update product (authenticated)
- ✅ Delete product (authenticated)
- ✅ Add to favorites (authenticated)
- ✅ Remove from favorites (authenticated)
- ✅ Get favorites (authenticated)

---

**Happy Testing! 🚀**

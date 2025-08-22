# Neel Practical Server - MongoDB API

A Node.js/Express server with MongoDB integration featuring user authentication and product management APIs.

## Features

- **MongoDB Integration**: Complete migration from MySQL to MongoDB using Mongoose
- **User Authentication**: JWT-based authentication with register/login endpoints
- **Admin Authentication**: Separate admin login system
- **Product CRUD**: Full product management with advanced filtering and search
- **Input Validation**: Joi-based request validation
- **Error Handling**: Comprehensive error handling and logging
- **Security**: Password hashing with bcrypt, JWT tokens

## API Endpoints

### Authentication Routes (`/api/auth`)

#### Public Routes
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login

#### Protected Routes (Require JWT token)
- `GET /api/auth/profile` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Product Routes (`/api/products`)
All product routes require authentication.

- `POST /api/products` - Create new product
- `GET /api/products` - Get all products with pagination and filters
- `GET /api/products/categories` - Get all product categories
- `GET /api/products/brands` - Get all product brands
- `GET /api/products/:id` - Get product by ID
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Soft delete product

#### Product Query Parameters
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `category` - Filter by category
- `brand` - Filter by brand
- `status` - Filter by status (1: active, 2: inactive)
- `featured` - Filter by featured status (true/false)
- `search` - Text search across name, description, category, brand, tags
- `min_price` - Minimum price filter
- `max_price` - Maximum price filter
- `sort_by` - Sort field (default: createdAt)
- `sort_order` - Sort order (asc/desc, default: desc)

## Database Models

### User Model
- `first_name`, `last_name` - User name
- `email` - Unique email address
- `password` - Hashed password
- `phone` - Phone number (optional)
- `user_type` - 1: regular user, 2: admin
- `user_status` - 1: active, 2: inactive
- `admin_status` - 1: active, 2: deactivated by admin
- `login_type` - 1: email/password, 2: social login
- `organization_id` - Reference to organization
- `timezone_id` - User timezone
- `refresh_token` - JWT refresh token

### Product Model
- `name` - Product name
- `description` - Product description
- `price` - Product price
- `category` - Product category
- `brand` - Product brand
- `sku` - Stock Keeping Unit (unique)
- `stock_quantity` - Available quantity
- `images` - Array of image URLs
- `tags` - Array of tags for search
- `specifications` - Key-value pairs for product specs
- `status` - 1: active, 2: inactive
- `featured` - Boolean for featured products
- `created_by`, `updated_by` - User references

### Timezone Model
- `timezone_id` - Unique timezone identifier
- `timezone_name` - Timezone name
- `timezone_offset` - UTC offset
- `status` - 1: active, 2: inactive

## Environment Variables

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/neel_practical_db
MONGODB_HOST=localhost
MONGODB_PORT=27017
MONGODB_DATABASE=neel_practical_db

# JWT Configuration
JWT_ACCESS_TOKEN_SECRET='TELEPATH@123'
JWT_ACCESS_TOKEN_EXPIRY=1h
JWT_REFRESH_TOKEN_SECRET='TELEPATH@123'
JWT_REFRESH_TOKEN_EXPIRY=1h

# App Configuration
APP_PORT=3003
HOST_URL_PREFIX='/api'
```

## Installation & Setup

1. Install dependencies:
```bash
pnpm install
```

2. Ensure MongoDB is running locally or update MONGODB_URI in .env

3. Seed sample data (optional):
```bash
node scripts/seedData.js
```

4. Start the server:
```bash
pnpm start
```

## Sample Data

After running the seed script, you'll have:

**Admin User:**
- Email: admin@example.com
- Password: admin123

**Regular User:**
- Email: user@example.com
- Password: user123

**Sample Products:**
- iPhone 15 Pro
- MacBook Air M3
- Samsung Galaxy S24

## Authentication

Include JWT token in request headers:
```
Authorization: Bearer <your-jwt-token>
```

## Request/Response Examples

### User Registration
```bash
POST /api/auth/register
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890"
}
```

### Create Product
```bash
POST /api/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description",
  "price": 99.99,
  "category": "Electronics",
  "brand": "Brand Name",
  "sku": "PROD001",
  "stock_quantity": 100,
  "tags": ["tag1", "tag2"],
  "featured": true
}
```

### Get Products with Filters
```bash
GET /api/products?category=Electronics&featured=true&page=1&limit=10
Authorization: Bearer <token>
```

## Error Handling

All endpoints return consistent error responses:
```json
{
  "message": "Error description",
  "data": {}
}
```

## Success Responses

All successful requests return:
```json
{
  "message": "Success message",
  "data": {
    // Response data
  }
}
```

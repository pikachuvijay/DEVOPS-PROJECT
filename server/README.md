# VELURE Backend API

A Node.js/Express backend for the VELURE e-commerce platform with MongoDB.

## Prerequisites

- Node.js 18+
- MongoDB (local installation or MongoDB Atlas)

## Setup

1. **Install dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Configure environment:**
   
   Edit `.env` file with your settings:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/velure
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NODE_ENV=development
   ```

3. **Start MongoDB:**
   
   Make sure MongoDB is running locally, or update `MONGODB_URI` for MongoDB Atlas.

4. **Seed the database:**
   ```bash
   npm run seed
   ```
   This creates sample products and test users:
   - Admin: `admin@velure.com` / `admin123`
   - User: `test@velure.com` / `test123`

5. **Start the server:**
   ```bash
   npm run dev
   ```
   Server runs at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update profile (protected)

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `GET /api/products/new-arrivals` - Get new arrivals
- `GET /api/products/best-sellers` - Get best sellers
- `GET /api/products/category/:category` - Get by category

### Cart
- `GET /api/cart` - Get user's cart (protected)
- `POST /api/cart/add` - Add item to cart (protected)
- `PUT /api/cart/update` - Update item quantity (protected)
- `DELETE /api/cart/remove` - Remove item (protected)
- `DELETE /api/cart/clear` - Clear cart (protected)
- `POST /api/cart/sync` - Sync local cart with server (protected)

### Wishlist
- `GET /api/wishlist` - Get user's wishlist (protected)
- `POST /api/wishlist/add` - Add product (protected)
- `DELETE /api/wishlist/remove` - Remove product (protected)
- `GET /api/wishlist/check/:productId` - Check if in wishlist (protected)

### Orders
- `POST /api/orders` - Create order (protected)
- `GET /api/orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `PUT /api/orders/:id/cancel` - Cancel order (protected)

### Reviews
- `GET /api/reviews/product/:productId` - Get product reviews
- `POST /api/reviews` - Create review (protected)
- `PUT /api/reviews/:id` - Update review (protected)
- `DELETE /api/reviews/:id` - Delete review (protected)

## Project Structure

```
server/
├── index.js           # Express app setup
├── seed.js            # Database seeding script
├── .env               # Environment variables
├── package.json
├── middleware/
│   └── auth.js        # JWT authentication middleware
├── models/
│   ├── Product.js     # Product schema
│   ├── User.js        # User schema with auth
│   ├── Cart.js        # Shopping cart schema
│   ├── Wishlist.js    # Wishlist schema
│   ├── Order.js       # Order schema
│   └── Review.js      # Review schema
└── routes/
    ├── products.js    # Product routes
    ├── users.js       # Auth & user routes
    ├── cart.js        # Cart routes
    ├── wishlist.js    # Wishlist routes
    ├── orders.js      # Order routes
    └── reviews.js     # Review routes
```

## Tech Stack

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **cors** - Cross-origin requests
- **dotenv** - Environment variables

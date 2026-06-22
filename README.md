# MERN E-Commerce Web Application

## Project Structure

- `backend/` - Express API with MongoDB and JWT auth
- `frontend/` - React app with Tailwind CSS

## Backend Setup

1. Navigate to `backend`
2. Copy `.env.example` to `.env`
3. Install dependencies: `npm install`
4. Start server: `npm run dev`
5. Seed sample data: `npm run seed`

## Frontend Setup

1. Navigate to `frontend`
2. Install dependencies: `npm install`
3. Start app: `npm start`

## Environment Variables

Backend `.env`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_here
CLIENT_URL=http://localhost:5173
```

Frontend `.env`:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

### Products
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)

### Cart
- `GET /api/cart`
- `POST /api/cart/add`
- `PUT /api/cart/update`
- `DELETE /api/cart/remove/:productId`

### Orders
- `POST /api/orders`
- `GET /api/orders`
- `GET /api/orders/:id`
- `PUT /api/orders/:id/status` (admin)

## Data Models

### User
- `name`, `email`, `password`, `role`, `createdAt`

### Product
- `name`, `description`, `category`, `price`, `stock`, `image`, `createdAt`

### Cart
- `userId`, `items` with `productId` and `quantity`

### Order
- `userId`, `products`, `totalAmount`, `orderStatus`, `createdAt`

## Sample Accounts

- Admin: `admin@example.com` / `admin123`
- User: `user@example.com` / `user1234`

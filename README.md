# Aurelle - Fashion E-commerce Store

A full-stack fashion e-commerce website built for the CodeAlpha internship.

## Features
- User register and login (JWT authentication) with strong password rules
- Forgot and reset password via emailed link
- Product catalogue with categories, search and sorting
- Product detail page with image gallery, size and colour selection
- Shopping bag and wishlist (saved in the browser)
- Checkout with shipping address validation (Cash on Delivery)
- Order history (My Orders)
- Prices, stock and delivery fee are calculated on the server
- Responsive design for mobile and desktop

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: MongoDB Atlas (Mongoose)
- Auth: JWT, bcrypt

## Setup
1. Clone the repository and install packages:
   ```
   git clone https://github.com/Qi-gif320/CodeAlpha_EcommerceStore.git
   cd CodeAlpha_EcommerceStore
   npm install
   ```
2. Create a `.env` file in the project root:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   PORT=5000
   BASE_URL=http://localhost:5000
   ```
   Optional (for real reset emails): `EMAIL_USER` and `EMAIL_PASS` (Gmail app password). Without them the reset link is printed in the server terminal.
3. Add sample products:
   ```
   node seed.js
   ```
4. Start the server:
   ```
   npm run dev
   ```
5. Open http://localhost:5000

## API Overview
- `POST /api/auth/register`, `POST /api/auth/login`
- `POST /api/auth/forgot-password`, `POST /api/auth/reset-password/:token`
- `GET /api/products` (supports `category`, `search`, `sort`, `newArrival`, `bestSeller`)
- `GET /api/products/:id`
- `POST /api/orders`, `GET /api/orders/my` (login required)
- `POST/PUT/DELETE /api/products` (admin only)
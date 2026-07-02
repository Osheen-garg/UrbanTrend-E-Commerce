# UrbanThread - MERN E-Commerce Website

A full-stack e-commerce web application built using the MERN stack. It provides separate user and admin modules with secure authentication, product management, shopping cart, order management, and online payment integration.

---

## Features

### User
- User Registration & Login
- JWT Authentication
- Browse Products
- Search & Filter Products
- Category-wise Products
- Pagination
- Product Details
- Add to Cart
- Manage Cart Quantity
- Address Management
- Checkout
- Razorpay Payment Integration (Test Mode)
- Order History

### Admin
- Secure Admin Login
- Dashboard
- Product Management (Add, Update, Delete)
- Order Management
- View Recent Orders
- Store Statistics (Products, Orders, Users, Revenue)


## Responsive Design

The application is fully responsive and optimized for:

- Desktop
- Laptop
- Tablet
- Mobile Devices
---
Responsive layouts are built using Tailwind CSS to provide a consistent user experience across different screen sizes.
## Tech Stack

### Frontend
- React
- React Router
- Tailwind CSS
- Axios
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- Cloudinary
- Razorpay
- Nodemon


---

## Installation

### Backend

```bash
cd Backend
npm install
nodemon server.js
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

---

## Environment Variables

### Backend (.env)

```
MONGO_URI=
JWT_SECRET=

CLOUD_NAME=
API_KEY=
API_SECRET=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

### Frontend (.env)

```
VITE_API_URL=
VITE_RAZORPAY_KEY_ID=
```

---
## Admin Setup

This project does not provide a public admin registration page for security reasons.

To create the initial admin account, run the following command from the Backend directory:

```bash
npm run createAdmin
```
This script creates an admin user with the credentials configured in the project.

---

## Admin Login

After creating the admin account, access the admin panel using:

```
http://localhost:5173/admin/login
```

Login with the admin credentials created by the script.

---

## Why is there no Admin Registration?

Admin accounts are intentionally not created through a public registration page.

This follows a common security practice where only the application owner or system administrator can create the initial admin account. After that, administrators log in through the dedicated admin login page.

## Screenshots

### Home Page

![Home](screenshot/home.png)

### Products Page

![Products](screenshot/products.png)

### Product Details

![Product Details](screenshot/productdetails.png)

### Shopping Cart

![Cart](screenshot/cart.png)

### payment

![Checkout](screenshot/payment.png)

### My Orders

![Orders](screenshot/myorders.png)

### Admin Login

![Admin Login](screenshot/admin-login.png)

### Admin Dashboard

![Dashboard](screenshot/admin-dashboard.png)

### Admin Products

![Products](screenshot/admin-products.png)

### Admin Orders

![Orders](screenshot/admin-orders.png)

## Future Improvements

- Wishlist
- Product Reviews & Ratings
- Coupon System
- Email Notifications
- Sales Analytics
- Inventory Alerts

---

## Author

**Osheen Garg**

LinkedIn: www.linkedin.com/in/osheen-garg-698aa2250

GitHub: https://github.com/Osheen-garg

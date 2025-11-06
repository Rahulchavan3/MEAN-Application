MEAN Shop

MEAN Shop is a full-stack e-commerce project built with the MEAN stack (MongoDB, Express, Angular, Node.js) and MySQL for user management. It allows users to register, login, manage products, place orders, and view reports. The frontend uses Angular with Bootstrap for a professional, responsive, and visually appealing interface. Authentication is handled using JWT tokens, and route protection is implemented with Angular Auth Guard.

Features
Frontend (Angular)

Dashboard

Shows all key actions: products, orders, reports.

Quick links to navigate between modules.

Products

View all products in a responsive list.

Create, update, and delete products.

Icons for actions (add, delete).

Orders

Select multiple products and place orders.

View all user orders with total amounts.

Delete orders individually.

Real-time total calculation when selecting products.

Authentication

Register a new account.

Login using username/password.

Logout functionality.

Username displayed in navbar when logged in.

Auth Guard

Protects routes like /products, /orders, and /reports.

Only guests can access /login and /register.

UI / UX

Professional Bootstrap 5 design with gradients and shadows.

Responsive navbar with icons and dropdown menu for logged-in users.

Login/Register buttons styled to stand out.

Dashboard is the central hub for navigation.

Weather Widget (Optional Example)

Input city and fetch weather using OpenWeather API.

Backend (Node.js + Express + MongoDB + MySQL)

User Management

Registration and login.

JWT token authentication.

Stores username in local storage for display in frontend navbar.

MySQL integration to store user data.

Product Management

CRUD operations on products.

Fields: name, price, description.

MongoDB stores all product data.

Order Management

Users can place orders with multiple products.

Orders store: userId, productIds, totalAmount.

Order validation:

Checks for valid productIds.

Ensures user owns the order before update/delete.

Reports

(Placeholder for order reports or analytics, expandable in the future)

Error Handling

Proper HTTP status codes and messages for all API responses.

Validates payloads and user access.

Secure Routes

Backend routes protected using JWT middleware.

How to Use

Open the app in browser: http://localhost:4200.

Register a new account or login.

Navigate to Dashboard:

View quick links for Products, Orders, Reports.

Products page:

Add new products.

View product list with edit/delete icons.

Orders page:

Select multiple products and create order.

View placed orders and delete if needed.

Navbar updates dynamically based on login status.

Logout to return to guest view.
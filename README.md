# Food Ordering System (Role-Based Access Control)

This project is a **full-stack food ordering application** implementing:

- Role Based Access Control (RBAC)
- Country-based access restrictions
- Restaurant & menu browsing
- Order creation and checkout

## Tech Stack

Backend
- Node.js
- Express

Frontend
- React

## Features

### Roles

Admin
- View restaurants
- Create order
- Checkout order
- Cancel order
- Update payment methods

Manager
- View restaurants
- Create order
- Checkout order
- Cancel order

Member
- View restaurants
- Create order

### Country Restriction

Managers and Members can only view restaurants within their assigned country.

Example:
- Captain Marvel → India restaurants
- Captain America → America restaurants

Admin can view all restaurants.

---

## Backend Setup

Navigate to backend folder:

```
cd backend
```

Install dependencies:

```
npm install express cors
```

Run backend server:

```
node server.js
```

Backend runs at:

```
http://127.0.0.1:8080
```

---

## Frontend Setup

Navigate to frontend folder:

```
cd frontend
```

Install dependencies:

```
npm install
```

Run React app:

```
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

## Example Users

| User | Role | Country |
|-----|------|------|
Nick Fury | Admin | Global |
Captain Marvel | Manager | India |
Captain America | Manager | America |
Thanos | Member | India |
Thor | Member | India |
Travis | Member | America |

---

## API Endpoints

GET `/users`

GET `/restaurants/:userId`

GET `/menu/:restaurantId`

POST `/create-order`

POST `/checkout`

POST `/cancel-order`

POST `/update-payment`

---

## Demo Flow

1. Select user
2. View available restaurants
3. Choose restaurant
4. View menu
5. Add items to cart
6. Create order

---

## Author

Siri Varsha

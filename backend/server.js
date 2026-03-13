const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- USERS ---------------- */

const users = [
  { id: 1, name: "Nick Fury", role: "ADMIN", country: "GLOBAL" },
  { id: 2, name: "Captain Marvel", role: "MANAGER", country: "INDIA" },
  { id: 3, name: "Captain America", role: "MANAGER", country: "AMERICA" },
  { id: 4, name: "Thanos", role: "MEMBER", country: "INDIA" },
  { id: 5, name: "Thor", role: "MEMBER", country: "INDIA" },
  { id: 6, name: "Travis", role: "MEMBER", country: "AMERICA" }
];

/* ---------------- RESTAURANTS ---------------- */

const restaurants = [
  { id: 1, name: "Dominos", country: "INDIA" },
  { id: 2, name: "Pizza Hut", country: "INDIA" },
  { id: 3, name: "Burger King", country: "AMERICA" },
  { id: 4, name: "KFC", country: "AMERICA" }
];

/* ---------------- MENU ---------------- */

const menuItems = [
  { id: 1, name: "Pepperoni Pizza", restaurantId: 1 },
  { id: 2, name: "Veg Pizza", restaurantId: 1 },
  { id: 3, name: "Cheese Pizza", restaurantId: 2 },
  { id: 4, name: "Chicken Burger", restaurantId: 3 },
  { id: 5, name: "Fries", restaurantId: 3 },
  { id: 6, name: "Fried Chicken", restaurantId: 4 }
];

/* ---------------- ORDERS ---------------- */

let orders = [];

/* ---------------- PAYMENT ---------------- */

let paymentMethods = [
  { id: 1, type: "Credit Card", userId: 1 }
];

/* ---------------- APIs ---------------- */

app.get("/", (req, res) => {
  res.send("Food Ordering Backend Running");
});

app.get("/users", (req, res) => {
  res.json(users);
});

/* Restaurants with country restriction */

app.get("/restaurants/:userId", (req, res) => {

  const userId = parseInt(req.params.userId);
  const user = users.find(u => u.id === userId);

  if (!user) return res.status(404).send("User not found");

  if (user.role === "ADMIN") {
    return res.json(restaurants);
  }

  const filtered = restaurants.filter(
    r => r.country === user.country
  );

  res.json(filtered);
});

/* Menu */

app.get("/menu/:restaurantId", (req, res) => {

  const restaurantId = parseInt(req.params.restaurantId);

  const items = menuItems.filter(
    m => m.restaurantId === restaurantId
  );

  res.json(items);
});

/* Create Order */

app.post("/create-order", (req, res) => {

  const { userId, restaurantId, items } = req.body;

  const order = {
    id: orders.length + 1,
    userId,
    restaurantId,
    items,
    status: "CREATED"
  };

  orders.push(order);

  res.json(order);
});

/* Checkout */

app.post("/checkout", (req, res) => {

  const { userId, orderId } = req.body;

  const user = users.find(u => u.id === userId);
  const order = orders.find(o => o.id === orderId);

  if (!user || !order) return res.status(404).send("Not found");

  if (user.role === "MEMBER") {
    return res.status(403).send("Members cannot checkout");
  }

  order.status = "PAID";

  res.json(order);
});

/* Cancel */

app.post("/cancel-order", (req, res) => {

  const { userId, orderId } = req.body;

  const user = users.find(u => u.id === userId);
  const order = orders.find(o => o.id === orderId);

  if (!user || !order) return res.status(404).send("Not found");

  if (user.role === "MEMBER") {
    return res.status(403).send("Members cannot cancel");
  }

  order.status = "CANCELLED";

  res.json(order);
});

/* Payment update */

app.post("/update-payment", (req, res) => {

  const { userId, type } = req.body;

  const user = users.find(u => u.id === userId);

  if (!user) return res.status(404).send("User not found");

  if (user.role !== "ADMIN") {
    return res.status(403).send("Only Admin can update payment");
  }

  const payment = {
    id: paymentMethods.length + 1,
    type,
    userId
  };

  paymentMethods.push(payment);

  res.json(payment);
});

app.listen(8080, () => {
  console.log("Server running on port 8080");
});
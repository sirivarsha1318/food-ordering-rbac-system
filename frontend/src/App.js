import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [users, setUsers] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);

  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  useEffect(() => {

    fetch("http://127.0.0.1:8080/users")
      .then(res => res.json())
      .then(data => setUsers(data));

  }, []);

  const loadRestaurants = (userId) => {

    fetch(`http://127.0.0.1:8080/restaurants/${userId}`)
      .then(res => res.json())
      .then(data => setRestaurants(data));

  };

  const loadMenu = (restaurantId) => {

    fetch(`http://127.0.0.1:8080/menu/${restaurantId}`)
      .then(res => res.json())
      .then(data => setMenu(data));

  };

  const addToCart = (item) => {

    setCart([...cart, item]);

  };

  const createOrder = () => {

    const itemIds = cart.map(i => i.id);

    fetch("http://127.0.0.1:8080/create-order", {

      method: "POST",
      headers: { "Content-Type": "application/json" },

      body: JSON.stringify({
        userId: selectedUser.id,
        restaurantId: selectedRestaurant.id,
        items: itemIds
      })

    })
      .then(res => res.json())
      .then(data => {

        alert("Order created! Order ID: " + data.id);
        setCart([]);

      });

  };

  return (

    <div>

      <div className="navbar">
        🍔 Food Ordering System
      </div>

      <div className="container">

        {/* USER SELECTION */}

        <div className="card">

          <h2>Select User</h2>

          {users.map(user => (

            <button
              key={user.id}
              onClick={() => {

                setSelectedUser(user);
                loadRestaurants(user.id);

              }}
            >
              {user.name} ({user.role})
            </button>

          ))}

        </div>

        {/* RESTAURANTS */}

        {selectedUser && (

          <div className="card">

            <h2>Restaurants</h2>

            {restaurants.map(r => (

              <button
                key={r.id}
                onClick={() => {

                  setSelectedRestaurant(r);
                  loadMenu(r.id);

                }}
              >
                {r.name}
              </button>

            ))}

          </div>

        )}

        {/* MENU */}

        {selectedRestaurant && (

          <div className="card">

            <h2>Menu</h2>

            {menu.map(item => (

              <div className="menu-item" key={item.id}>

                {item.name}

                <button onClick={() => addToCart(item)}>
                  Add
                </button>

              </div>

            ))}

          </div>

        )}

        {/* CART */}

        {cart.length > 0 && (

          <div className="card">

            <h2>Cart</h2>

            {cart.map((item, i) => (

              <div key={i} className="cart-item">
                {item.name}
              </div>

            ))}

            <button onClick={createOrder}>
              Create Order
            </button>

          </div>

        )}

      </div>

    </div>

  );

}

export default App;
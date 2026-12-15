import "./App.css";
import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-gray-900 text-white px-8 py-5">
      <h1 className="text-2xl font-bold">BL Restaurant</h1>
      <p className="text-gray-400">Good Food, Good Mood</p>

      <nav className="flex gap-6 mt-4">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact Us</Link>
      </nav>
    </header>
  );
}
function About() {
  return (
    <div className="info-page">
      <h2>About Us</h2>
      <p>Welcome to BL Restaurant!</p>
      <p>We serve delicious food with great quality.</p>
    </div>
  );
}
function Contact() {
  return (
    <div className="info-page">
      <h2 className="text-2xl font-bold">Contact Us</h2>
      <p className="mt-3">Email: contact@blrestaurant.com</p>
      <p>Phone: 123-456-789</p>
    </div>
  );
}
function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Foods");
  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const foods = [
    { name: "Burger Pizza", price: "29.99", category: "Fast Food" },
    { name: "Chicken Alfredo Pasta", price: "19.99", category: "Fast Food" },
    {
      name: "Chicken Nuggets and Fries",
      price: "14.99",
      category: "Fast Food",
    },
    { name: "Chicken Caesar Salad", price: "12.99", category: "Fast Food" },
    { name: "Pepperoni Pizza", price: "18.99", category: "Fast Food" },
    { name: "Cheese Burger", price: "16.99", category: "Fast Food" },

    { name: "Joojeh Kabab", price: "9.99", category: "Kebab" },
    { name: "Kabab Koobideh", price: "14.99", category: "Kebab" },
    { name: "Shishlik Kabab", price: "22.99", category: "Kebab" },

    { name: "Estanbuli Polo", price: "24.99", category: "Rice & Polo" },
    { name: "Zereshk Polo ba Morgh", price: "29.99", category: "Rice & Polo" },
  ];
  const addToCart = (food) => {
    setOrderPlaced(false);
    const existingFood = cart.find((item) => item.name === food.name);

    if (existingFood) {
      setCart((previousCart) =>
        previousCart.map((item) =>
          item.name === food.name
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart((previousCart) => [...previousCart, { ...food, quantity: 1 }]);
    }
  };
  const updateQuantity = (foodName, change) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.name === foodName
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };
  const clearCart = () => {
    setCart([]);
  };
  const checkout = () => {
    if (cart.length === 0) {
      return;
    }

    setOrderPlaced(true);
    setCart([]);
  };
  const removeFromCart = (foodName) => {
    setCart((previousCart) =>
      previousCart.filter((food) => food.name !== foodName),
    );
  };
  const totalPrice = cart.reduce((total, food) => {
    return total + Number(food.price) * food.quantity;
  }, 0);
  const totalItems = cart.reduce((total, food) => {
    return total + food.quantity;
  }, 0);
  const filteredFoods =
    selectedCategory === "All Foods"
      ? foods
      : foods.filter((food) => food.category === selectedCategory);
  return (
    <div className="menu-page">
      <div className="flex">
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold">Our Foods</h2>

          <div className="cart-box">
            <h2 className="text-xl font-bold mb-3">Shopping Cart</h2>
            <button onClick={clearCart} className="clear-cart-btn">
              Clear Cart
            </button>
            <button
              onClick={checkout}
              disabled={cart.length === 0}
              className="checkout-btn"
            >
              Checkout
            </button>
            {orderPlaced && (
              <p className="text-green-600 font-bold mt-3">
                Order placed successfully!
              </p>
            )}

            {cart.length === 0 ? (
              <p className="text-gray-500 mt-3">Your cart is empty!</p>
            ) : (
              cart.map((food) => (
                <div
                  key={food.name}
                  className="flex justify-between items-center mt-3"
                >
                  <div>
                    <p className="font-semibold">{food.name}</p>
                    <p className="text-sm text-gray-500">
                      ${food.price} × {food.quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span>
                      ${(Number(food.price) * food.quantity).toFixed(2)}
                    </span>

                    <button
                      onClick={() => updateQuantity(food.name, -1)}
                      className="bg-gray-300 px-3 py-1 rounded"
                    >
                      -
                    </button>

                    <span>{food.quantity}</span>

                    <button
                      onClick={() => updateQuantity(food.name, 1)}
                      className="bg-gray-300 px-3 py-1 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(food.name)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}

            <div className="border-t border-gray-300 mt-4 pt-3">
              <p className="font-bold text-lg">
                Total: ${totalPrice.toFixed(2)}
              </p>
            </div>
          </div>
          <p className="mt-3 text-gray-600">Cart Items: {totalItems}</p>
          <div className="grid grid-cols-3 gap-6 mt-6">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.name}
                name={food.name}
                price={food.price}
                onOrder={() => addToCart(food)}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

function Sidebar({ selectedCategory, setSelectedCategory }) {
  const categories = ["All Foods", "Fast Food", "Kebab", "Rice & Polo"];

  return (
    <aside className="sidebar">
      {" "}
      <h2 className="text-xl font-bold mb-5">Categories</h2>
      <ul className="space-y-3">
        {categories.map((category) => (
          <li
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`p-3 rounded-lg cursor-pointer ${
              selectedCategory === category
                ? "bg-gray-900 text-white"
                : "hover:bg-gray-300"
            }`}
          >
            {category}
          </li>
        ))}
      </ul>
    </aside>
  );
}

function FoodCard(props) {
  return (
    <div className="food-card">
      {" "}
      <div className="food-image">
        <span>Food Image</span>
      </div>
      <h3 className="text-lg font-bold text-gray-800">{props.name}</h3>
      <div className="flex justify-between items-center mt-4">
        <p className="text-green-600 font-bold">${props.price}</p>

        <button
          onClick={props.onOrder}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
        >
          Order
        </button>
      </div>
    </div>
  );
}
function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<MenuPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}
export default App;

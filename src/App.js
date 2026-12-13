import "./App.css";
import { useState } from "react";

function Header() {
  return (
    <header className="bg-gray-900 text-white px-8 py-5">
      <h1 className="text-2xl font-bold">BL Restaurant</h1>

      <p className="text-gray-400">Good Food, Good Mood</p>
    </header>
  );
}
function App() {
  const [selectedCategory, setSelectedCategory] = useState("All Foods");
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

  const filteredFoods =
    selectedCategory === "All Foods"
      ? foods
      : foods.filter((food) => food.category === selectedCategory);
  return (
    <div>
      <Header />

      <div className="flex">
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold">Our Foods</h2>

          <div className="grid grid-cols-3 gap-6 mt-6">
            {filteredFoods.map((food) => (
              <FoodCard key={food.name} name={food.name} price={food.price} />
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
    <aside className="w-64 bg-gray-100 p-5 min-h-screen">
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
    <div className="bg-white rounded-xl shadow-md p-4">
      <div className="h-40 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
        <span className="text-gray-500">Food Image</span>
      </div>

      <h3 className="text-lg font-bold">{props.name}</h3>

      <p className="text-gray-500 mt-2">${props.price}</p>
    </div>
  );
}

export default App;

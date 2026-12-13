import "./App.css";

function Header() {
  return (
    <header className="bg-gray-900 text-white px-8 py-5">
      <h1 className="text-2xl font-bold">BL Restaurant</h1>

      <p className="text-gray-400">Good Food, Good Mood</p>
    </header>
  );
}
function App() {
  return (
    <div>
      <Header />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold">Our Foods</h2>

          <div className="grid grid-cols-3 gap-6 mt-6">
            {/* Fast Food */}
            <FoodCard name="Burger Pizza" price="29.99" />
            <FoodCard name="Chicken Alfredo Pasta" price="19.99" />
            <FoodCard name="Chicken Nuggets and Fries" price="14.99" />
            <FoodCard name="Chicken Caesar Salad" price="12.99" />
            <FoodCard name="Pepperoni Pizza" price="18.99" />
            <FoodCard name="Cheese Burger" price="16.99" />

            {/* Kebab */}
            <FoodCard name="Joojeh Kabab" price="9.99" />
            <FoodCard name="Kabab Koobideh" price="14.99" />
            <FoodCard name="Shishlik Kabab" price="22.99" />

            {/* Rice & Polo */}
            <FoodCard name="Estanbuli Polo" price="24.99" />
            <FoodCard name="Zereshk Polo ba Morgh" price="29.99" />
          </div>
        </main>
      </div>
    </div>
  );
}
function Sidebar() {
  const categories = ["All Foods", "Fast Food", "Kebab", "Rice & Polo"];

  return (
    <aside className="w-64 bg-gray-100 p-5 min-h-screen">
      <h2 className="text-xl font-bold mb-5">Categories</h2>

      <ul className="space-y-3">
        {categories.map((category) => (
          <li
            key={category}
            className="p-3 rounded-lg hover:bg-gray-300 cursor-pointer"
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

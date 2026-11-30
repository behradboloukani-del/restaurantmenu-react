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

export default App;

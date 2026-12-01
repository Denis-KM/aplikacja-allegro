import { useState } from "react";
import ProductCard from "../components/ProductCard";

function Home({ products, search, addToCart }) {
  const [category, setCategory] = useState("Wszystkie");
  const [sort, setSort] = useState("default");

  const categories = ["Wszystkie", ...new Set(products.map((p) => p.category))];

  // filtrowanie po kategorii i wyszukiwarce
  let visible = products.filter((p) => {
    const text = (p.name + " " + p.description).toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase().trim());
    const matchesCategory = category === "Wszystkie" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  // sortowanie
  if (sort === "asc") visible = [...visible].sort((a, b) => a.price - b.price);
  if (sort === "desc") visible = [...visible].sort((a, b) => b.price - a.price);
  if (sort === "name") visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
      <aside className="md:w-56 shrink-0">
        <h2 className="font-bold text-lg mb-3">Kategorie</h2>
        <ul className="bg-white rounded border border-gray-200 overflow-hidden">
          {categories.map((c) => (
            <li key={c}>
              <button
                onClick={() => setCategory(c)}
                className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${
                  category === c ? "font-bold text-allegro border-l-4 border-allegro" : ""
                }`}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section className="flex-1">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="text-gray-600">
            {search ? `Wyniki dla „${search}”: ` : "Oferty: "}
            <span className="font-bold">{visible.length}</span>
          </p>
          <label className="text-sm">
            Sortuj:{" "}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-gray-300 rounded bg-white px-2 py-1"
            >
              <option value="default">domyślnie</option>
              <option value="asc">cena: od najniższej</option>
              <option value="desc">cena: od najwyższej</option>
              <option value="name">nazwa: A–Z</option>
            </select>
          </label>
        </div>

        {visible.length === 0 ? (
          <div className="bg-white rounded border border-gray-200 p-10 text-center">
            Nie znaleziono ofert. Zmień frazę wyszukiwania lub wybierz inną kategorię.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} addToCart={addToCart} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;

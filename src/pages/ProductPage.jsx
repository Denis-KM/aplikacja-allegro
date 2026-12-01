import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { formatPrice } from "../data/products";

function ProductPage({ products, addToCart }) {
  const { id } = useParams();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <p className="mb-4">Nie znaleziono takiej oferty.</p>
        <Link to="/" className="text-allegro font-semibold">Wróć do strony głównej</Link>
      </div>
    );
  }

  function handleAdd() {
    addToCart(product.id, qty);
    setAdded(true);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <p className="text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:underline">Strona główna</Link> / {product.category} / {product.name}
      </p>

      <div className="bg-white rounded border border-gray-200 p-6 grid md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded flex items-center justify-center text-9xl min-h-72">
          {product.emoji}
        </div>

        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-sm text-gray-500 mt-1">Kategoria: {product.category}</p>
          <p className="text-3xl font-extrabold mt-4">{formatPrice(product.price)}</p>
          {product.smart && <p className="text-smart font-bold mt-1">Smart! darmowa dostawa</p>}

          <h2 className="font-bold mt-6 mb-1">Opis</h2>
          <p className="text-gray-700 leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-3 mt-6">
            <div className="flex items-center border border-gray-300 rounded">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 hover:bg-gray-100">−</button>
              <span className="px-3 font-semibold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-2 hover:bg-gray-100">+</button>
            </div>
            <button onClick={handleAdd} className="flex-1 bg-allegro hover:bg-allegro-dark text-white font-semibold rounded py-3">
              Dodaj do koszyka
            </button>
          </div>

          {added && (
            <p className="mt-4 text-smart font-semibold">
              Dodano do koszyka. <Link to="/cart" className="underline">Przejdź do koszyka</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;

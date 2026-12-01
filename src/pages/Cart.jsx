import { useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../data/products";

function Cart({ cart, products, changeQuantity, removeFromCart, clearCart }) {
  const [ordered, setOrdered] = useState(false);

  const items = cart.map((c) => ({ ...products.find((p) => p.id === c.id), quantity: c.quantity }));
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function handleOrder() {
    clearCart();
    setOrdered(true);
  }

  if (ordered) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-white rounded border border-gray-200 p-10 text-center">
          <p className="text-2xl font-bold mb-2">Dziękujemy za zamówienie! 🎉</p>
          <p className="text-gray-600 mb-4">To tylko projekt szkolny, więc nic nie zostanie wysłane.</p>
          <Link to="/" className="text-allegro font-semibold">Wróć na stronę główną</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-white rounded border border-gray-200 p-10 text-center">
          <p className="text-xl font-bold mb-2">Twój koszyk jest pusty</p>
          <Link to="/" className="text-allegro font-semibold">Zobacz oferty</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Koszyk</h1>
      <div className="flex flex-col lg:flex-row gap-6">
        <ul className="flex-1 flex flex-col gap-3">
          {items.map((item) => (
            <li key={item.id} className="bg-white rounded border border-gray-200 p-4 flex items-center gap-4">
              <div className="bg-gray-100 rounded w-20 h-20 flex items-center justify-center text-4xl shrink-0">
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.id}`} className="font-semibold hover:underline">{item.name}</Link>
                <p className="text-sm text-gray-500">{formatPrice(item.price)} / szt.</p>
                <button onClick={() => removeFromCart(item.id)} className="text-sm text-gray-500 hover:text-allegro mt-1">
                  Usuń
                </button>
              </div>
              <div className="flex items-center border border-gray-300 rounded">
                <button onClick={() => changeQuantity(item.id, -1)} className="px-3 py-1 hover:bg-gray-100">−</button>
                <span className="px-2 font-semibold">{item.quantity}</span>
                <button onClick={() => changeQuantity(item.id, 1)} className="px-3 py-1 hover:bg-gray-100">+</button>
              </div>
              <p className="font-extrabold w-28 text-right">{formatPrice(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>

        <div className="lg:w-72 bg-white rounded border border-gray-200 p-5 h-fit">
          <h2 className="font-bold text-lg mb-3">Podsumowanie</h2>
          <div className="flex justify-between mb-4">
            <span>Razem</span>
            <span className="text-2xl font-extrabold">{formatPrice(total)}</span>
          </div>
          <button onClick={handleOrder} className="w-full bg-allegro hover:bg-allegro-dark text-white font-semibold rounded py-3">
            Kupuję i płacę
          </button>
          <button onClick={clearCart} className="w-full text-sm text-gray-500 hover:text-allegro mt-3">
            Wyczyść koszyk
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;

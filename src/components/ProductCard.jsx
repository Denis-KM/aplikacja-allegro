import { Link } from "react-router-dom";
import { formatPrice } from "../data/products";

function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white rounded border border-gray-200 hover:shadow-lg transition-shadow flex flex-col">
      <Link to={`/product/${product.id}`} className="flex-1 p-3">
        <div className="bg-gray-100 rounded h-40 flex items-center justify-center text-7xl">
          {product.emoji}
        </div>
        <p className="text-xs text-gray-500 mt-3">{product.category}</p>
        <h3 className="font-semibold mt-1 leading-snug">{product.name}</h3>
        <p className="text-xl font-extrabold mt-2">{formatPrice(product.price)}</p>
        {product.smart && <p className="text-smart font-bold text-sm mt-1">Smart! darmowa dostawa</p>}
      </Link>
      <div className="p-3 pt-0">
        <button
          onClick={() => addToCart(product.id)}
          className="w-full bg-allegro hover:bg-allegro-dark text-white font-semibold rounded py-2"
        >
          Dodaj do koszyka
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

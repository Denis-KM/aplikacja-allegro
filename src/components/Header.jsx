import { Link, useNavigate } from "react-router-dom";

function Header({ search, setSearch, cartCount }) {
  const navigate = useNavigate();

  function handleChange(e) {
    setSearch(e.target.value);
    navigate("/", { replace: true }); // wyniki wyszukiwania są na stronie głównej
  }

  return (
    <header className="bg-allegro sticky top-0 z-10 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center gap-3 px-4 py-3">
        <Link to="/" className="text-white text-3xl font-extrabold tracking-tight">
          allegro
        </Link>

        <div className="flex flex-1 bg-white rounded overflow-hidden">
          <input
            type="text"
            value={search}
            onChange={handleChange}
            placeholder="czego szukasz?"
            className="flex-1 px-4 py-2 outline-none min-w-0"
          />
          <button className="bg-ink text-white font-semibold px-5 hover:bg-black">Szukaj</button>
        </div>

        <Link to="/cart" className="text-white font-semibold flex items-center gap-2 whitespace-nowrap">
          <span className="text-xl">🛒</span>
          <span className="hidden sm:inline">Koszyk</span>
          {cartCount > 0 && (
            <span className="bg-white text-allegro text-sm font-bold rounded-full px-2">{cartCount}</span>
          )}
        </Link>
      </div>
    </header>
  );
}

export default Header;

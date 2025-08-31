function Navbar({ cartCount, onCartClick }) {
  return (
    <nav className="flex justify-between items-center bg-blue-600 text-white px-6 py-4 shadow-lg">
      <h1 className="text-xl font-bold">🛒 Fake Store</h1>
      <button
        onClick={onCartClick}
        className="relative bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold shadow hover:bg-gray-200"
      >
        Cart
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full px-2 py-0 text-sm">
            {cartCount}
          </span>
        )}
      </button>
    </nav>
  );
}

export default Navbar;
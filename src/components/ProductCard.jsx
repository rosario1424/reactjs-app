function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain mb-4"
      />
      <h2 className="text-sm font-semibold mb-2">{product.title}</h2>
      <p className="text-lg font-bold text-green-600 mb-2">${product.price}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
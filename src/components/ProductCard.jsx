export default function ProductCard({ product, add }) {
  return (
    <div className="card">
      <img src={product.img} className="card-img" />

      <h3>{product.title}</h3>
      <p className="price">₹{product.price}</p>

      <button className="btn" onClick={() => add(product)}>
        Add to Cart
      </button>
    </div>
  );
}


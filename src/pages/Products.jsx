import { products } from "../data";
import ProductCard from "../components/ProductCard";

export default function Products({ add }) {
  return (
    <div className="page">
      <h2>All Products</h2>

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} add={add} />
        ))}
      </div>
    </div>
  );
}

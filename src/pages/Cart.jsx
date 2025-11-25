export default function Cart({ cart }) {
  const total = cart.reduce((s, p) => s + p.price * p.qty, 0);

  return (
    <div className="page">
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.img} />
          <div>
            <h4>{item.title}</h4>
            <p>₹{item.price} × {item.qty}</p>
          </div>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

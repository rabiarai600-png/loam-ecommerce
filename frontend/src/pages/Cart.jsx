import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { items, updateQty, removeFromCart, itemsPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const shipping = itemsPrice > 100 || itemsPrice === 0 ? 0 : 10;
  const total = itemsPrice + shipping;

  const handleCheckout = () => {
    navigate(user ? '/checkout' : '/login?redirect=/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p style={{ margin: '10px 0 20px' }}>Browse the shop and add something you like.</p>
          <Link to="/" className="btn btn-primary">Continue shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <h2 style={{ marginBottom: 24 }}>Your cart</h2>
      <div className="cart-layout">
        <div>
          {items.map((item) => (
            <div className="cart-row" key={item.product}>
              <img src={item.image} alt={item.name} />
              <div>
                <div style={{ fontWeight: 600 }}>{item.name}</div>
                <div style={{ fontSize: '0.85rem', color: '#5c6656' }}>${item.price.toFixed(2)} each</div>
              </div>
              <div className="qty-selector">
                <button onClick={() => updateQty(item.product, Math.max(1, item.qty - 1))}>−</button>
                <span>{item.qty}</span>
                <button
                  onClick={() => updateQty(item.product, Math.min(item.countInStock, item.qty + 1))}
                  disabled={item.qty >= item.countInStock}
                >
                  +
                </button>
              </div>
              <button className="btn btn-danger" onClick={() => removeFromCart(item.product)}>
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="summary-card">
          <h3 style={{ marginBottom: 14 }}>Order summary</h3>
          <div className="summary-row">
            <span>Items</span>
            <span>${itemsPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={handleCheckout}>
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

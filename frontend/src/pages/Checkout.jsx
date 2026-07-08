import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { items, itemsPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const shipping = itemsPrice > 100 ? 0 : 10;
  const total = itemsPrice + shipping;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const orderItems = items.map((i) => ({ product: i.product, qty: i.qty }));
      const { data } = await api.post('/orders', {
        orderItems,
        shippingAddress: form,
        paymentMethod,
      });
      clearCart();
      navigate(`/orders/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h2>Nothing to check out</h2>
          <p>Your cart is empty — add a product first.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <div className="cart-layout">
        <form className="form-card" style={{ margin: 0, maxWidth: 'none' }} onSubmit={handleSubmit}>
          <h2 style={{ marginBottom: 20 }}>Shipping details</h2>
          {error && <div className="form-error">{error}</div>}
          <div className="form-group">
            <label>Full name</label>
            <input name="fullName" required value={form.fullName} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input name="address" required value={form.address} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>City</label>
            <input name="city" required value={form.city} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Postal code</label>
            <input name="postalCode" required value={form.postalCode} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input name="country" required value={form.country} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Payment method</label>
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
              <option>Cash on Delivery</option>
              <option>Card on Delivery</option>
              <option>Bank Transfer</option>
            </select>
          </div>
          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Placing order…' : 'Place order'}
          </button>
        </form>

        <div className="summary-card">
          <h3 style={{ marginBottom: 14 }}>Order summary</h3>
          {items.map((i) => (
            <div className="summary-row" key={i.product}>
              <span>{i.name} × {i.qty}</span>
              <span>${(i.price * i.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

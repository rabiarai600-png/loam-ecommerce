import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        setError('Could not load your orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="container section">Loading…</div>;
  if (error) return <div className="container section"><p className="form-error">{error}</p></div>;

  if (orders.length === 0) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h2>No orders yet</h2>
          <p style={{ margin: '10px 0 20px' }}>Once you place an order, it'll show up here.</p>
          <Link to="/" className="btn btn-primary">Start shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <h2 style={{ marginBottom: 24 }}>My orders</h2>
      {orders.map((order) => (
        <Link to={`/orders/${order._id}`} key={order._id} className="order-card">
          <div>
            <div style={{ fontWeight: 600 }}>Order #{order._id.slice(-8).toUpperCase()}</div>
            <div style={{ fontSize: '0.85rem', color: '#5c6656' }}>
              {new Date(order.createdAt).toLocaleDateString()} · {order.orderItems.length} item(s)
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span className={`status-pill status-${order.status}`}>{order.status}</span>
            <span className="price-tag">${order.totalPrice.toFixed(2)}</span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Orders;

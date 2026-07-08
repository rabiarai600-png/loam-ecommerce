import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        setError('Order not found, or you do not have access to it.');
      }
    };
    fetchOrder();
  }, [id]);

  if (error) return <div className="container section"><p className="form-error">{error}</p></div>;
  if (!order) return <div className="container section">Loading…</div>;

  return (
    <div className="container section">
      <div className="section-head">
        <h2>Order #{order._id.slice(-8).toUpperCase()}</h2>
        <span className={`status-pill status-${order.status}`}>{order.status}</span>
      </div>

      <div className="cart-layout">
        <div>
          <div className="summary-card" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 10 }}>Shipping address</h3>
            <p style={{ margin: 0, lineHeight: 1.6 }}>
              {order.shippingAddress.fullName}<br />
              {order.shippingAddress.address}, {order.shippingAddress.city}<br />
              {order.shippingAddress.postalCode}, {order.shippingAddress.country}
            </p>
          </div>

          {order.orderItems.map((item) => (
            <div className="cart-row" key={item.product} style={{ gridTemplateColumns: '72px 1fr auto' }}>
              <img src={item.image} alt={item.name} />
              <div>
                <div style={{ fontWeight: 600 }}>{item.name}</div>
                <div style={{ fontSize: '0.85rem', color: '#5c6656' }}>Qty: {item.qty} × ${item.price.toFixed(2)}</div>
              </div>
              <div className="price-tag">${(item.qty * item.price).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="summary-card">
          <h3 style={{ marginBottom: 14 }}>Payment</h3>
          <div className="summary-row"><span>Method</span><span>{order.paymentMethod}</span></div>
          <div className="summary-row"><span>Items</span><span>${order.itemsPrice.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>${order.shippingPrice.toFixed(2)}</span></div>
          <div className="summary-row total"><span>Total</span><span>${order.totalPrice.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;

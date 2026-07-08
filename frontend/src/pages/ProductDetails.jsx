import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420"%3E%3Crect width="600" height="420" fill="%23f1f5f9"/%3E%3Cpath d="M132 300 236 198l70 69 46-45 116 78H132Z" fill="%23cbd5e1"/%3E%3Ccircle cx="390" cy="150" r="42" fill="%23e2e8f0"/%3E%3Ctext x="300" y="360" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="%2364758b"%3EImage unavailable%3C/text%3E%3C/svg%3E';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError('Product not found.');
      }
    };
    fetchProduct();
  }, [id]);

  if (error) {
    return (
      <div className="container section">
        <p className="form-error">{error}</p>
        <button className="btn btn-outline" onClick={() => navigate('/')}>Back to shop</button>
      </div>
    );
  }

  if (!product) return <div className="container section">Loading…</div>;

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="container section">
      <div className="details-grid">
        <div className="details-image">
          <img
            src={product.image || FALLBACK_IMAGE}
            alt={product.name}
            onError={(event) => {
              event.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
        </div>
        <div className="details-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="price-tag">${product.price.toFixed(2)}</div>
          <p className="description">{product.description}</p>

          <div className="qty-row">
            <div className="qty-selector">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.countInStock, q + 1))}
                disabled={qty >= product.countInStock}
              >
                +
              </button>
            </div>
            <span style={{ fontSize: '0.85rem', color: product.countInStock > 0 ? '#5c6656' : '#a13d2f' }}>
              {product.countInStock > 0 ? `${product.countInStock} in stock` : 'Out of stock'}
            </span>
          </div>

          <button
            className="btn btn-primary"
            disabled={product.countInStock === 0}
            onClick={handleAdd}
          >
            {added ? 'Added to cart ✓' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

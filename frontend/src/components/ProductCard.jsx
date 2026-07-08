import { Link } from 'react-router-dom';

const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420"%3E%3Crect width="600" height="420" fill="%23f1f5f9"/%3E%3Cpath d="M132 300 236 198l70 69 46-45 116 78H132Z" fill="%23cbd5e1"/%3E%3Ccircle cx="390" cy="150" r="42" fill="%23e2e8f0"/%3E%3Ctext x="300" y="360" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="%2364758b"%3EImage unavailable%3C/text%3E%3C/svg%3E';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <img
        src={product.image || FALLBACK_IMAGE}
        alt={product.name}
        onError={(event) => {
          event.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <span className="product-name">{product.name}</span>
        <div className="product-price">
          <span className="price-tag">${product.price.toFixed(2)}</span>
          {product.countInStock === 0 && <span className="stock-note">Out of stock</span>}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

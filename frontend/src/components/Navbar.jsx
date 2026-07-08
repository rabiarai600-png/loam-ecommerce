import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { itemsCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="brand">
          Loam<span className="brand-dot">.</span>
        </Link>
        <div className="nav-links">
          <Link to="/">Shop</Link>
          <Link to="/cart">
            Cart{itemsCount > 0 && <span className="cart-badge">{itemsCount}</span>}
          </Link>
          {user ? (
            <>
              <Link to="/orders">My Orders</Link>
              <button className="btn btn-accent" onClick={handleLogout} style={{ padding: '7px 16px' }}>
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-accent" style={{ padding: '7px 16px' }}>
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

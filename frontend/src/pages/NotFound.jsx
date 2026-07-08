import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="container section">
    <div className="empty-state">
      <h2>Page not found</h2>
      <p style={{ margin: '10px 0 20px' }}>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary">Back to shop</Link>
    </div>
  </div>
);

export default NotFound;

import { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Electronics', 'Home', 'Accessories', 'Stationery'];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (category !== 'All') params.category = category;
        if (keyword) params.keyword = keyword;
        const { data } = await api.get('/products', { params });
        setProducts(data);
        setError('');
      } catch (err) {
        setError('Could not load products. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetchProducts, 250); // small debounce for search typing
    return () => clearTimeout(timeout);
  }, [category, keyword]);

  return (
    <>
      <header className="hero">
        <div className="container">
          <div className="hero-eyebrow">New season essentials</div>
          <h1>Everyday goods, made to last.</h1>
          <p>
            Thoughtfully sourced electronics, home pieces, and accessories —
            built for daily use, not the landfill.
          </p>
        </div>
      </header>

      <section className="section container">
        <div className="section-head">
          <h2>Shop all</h2>
          <div className="filters">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`filter-chip ${category === c ? 'active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <input
            className="search-input"
            placeholder="Search products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        {loading && <p>Loading products…</p>}
        {error && <p className="form-error">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <div className="empty-state">No products match your search.</div>
        )}

        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;

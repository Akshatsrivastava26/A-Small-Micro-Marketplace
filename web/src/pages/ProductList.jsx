import { useState, useEffect } from 'react';
import { productAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import { motion } from 'framer-motion';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [favorites, setFavorites] = useState([]);

  const { isAuthenticated } = useAuth();
  const limit = 9;

  useEffect(() => {
    fetchProducts();
    if (isAuthenticated) {
      fetchFavorites();
    }
  }, [currentPage, search, isAuthenticated]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productAPI.getProducts({
        search,
        page: currentPage,
        limit,
      });
      setProducts(data.data);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      const data = await productAPI.getFavorites();
      setFavorites(data.data.map((p) => p._id));
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchProducts();
  };

  const handleFavoriteToggle = async (productId) => {
    if (!isAuthenticated) {
      alert('Please login to add favorites');
      return;
    }

    try {
      if (favorites.includes(productId)) {
        await productAPI.removeFromFavorites(productId);
        setFavorites(favorites.filter((id) => id !== productId));
      } else {
        await productAPI.addToFavorites(productId);
        setFavorites([...favorites, productId]);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Discover Products
        </h1>
        <p className="text-gray-600">
          Browse our collection of amazing products
        </p>
      </div>

      {/* Search Bar */}
      <motion.form
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSearch}
        className="mb-8"
      >
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field flex-1"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="btn-primary"
          >
            🔍 Search
          </motion.button>
        </div>
      </motion.form>

      {/* Products Grid */}
      {loading ? (
        <LoadingSpinner />
      ) : products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found</p>
        </div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onFavoriteToggle={handleFavoriteToggle}
                isFavorite={favorites.includes(product._id)}
              />
            ))}
          </motion.div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default ProductList;

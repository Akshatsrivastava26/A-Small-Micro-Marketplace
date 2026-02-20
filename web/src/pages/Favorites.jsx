import { useState, useEffect } from 'react';
import { productAPI } from '../api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { motion } from 'framer-motion';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const data = await productAPI.getFavorites();
      setFavorites(data.data);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = async (productId) => {
    try {
      await productAPI.removeFromFavorites(productId);
      setFavorites(favorites.filter((p) => p._id !== productId));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          ❤️ Your Favorites
        </h1>
        <p className="text-gray-600">
          Products you've saved for later
        </p>
      </div>

      {/* Favorites Grid */}
      {loading ? (
        <LoadingSpinner />
      ) : favorites.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 bg-white rounded-2xl shadow-sm"
        >
          <div className="text-6xl mb-4">💔</div>
          <p className="text-gray-500 text-lg mb-2">No favorites yet</p>
          <p className="text-gray-400 text-sm">
            Start adding products to your favorites!
          </p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {favorites.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onFavoriteToggle={handleFavoriteToggle}
              isFavorite={true}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Favorites;

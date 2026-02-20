import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onFavoriteToggle, isFavorite }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <Link to={`/products/${product._id}`}>
        <div className="relative">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-56 object-cover"
            loading="lazy"
          />
          <div className="absolute top-3 right-3">
            <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-5">
        <Link to={`/products/${product._id}`}>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-primary-600 transition-colors line-clamp-1">
            {product.title}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <Link to={`/products/${product._id}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-sm"
            >
              View Details
            </motion.button>
          </Link>

          {onFavoriteToggle && (
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.preventDefault();
                onFavoriteToggle(product._id);
              }}
              className="text-2xl focus:outline-none"
            >
              {isFavorite ? '❤️' : '🤍'}
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

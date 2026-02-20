const express = require('express');
const { body } = require('express-validator');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  addToFavorites,
  removeFromFavorites,
  getFavorites,
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');

const router = express.Router();

/**
 * Validation rules
 */
const productValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('image').trim().isURL().withMessage('Image must be a valid URL'),
];

/**
 * Routes
 */
router.route('/').get(getProducts).post(protect, productValidation, createProduct);

router.get('/favorites', protect, getFavorites);

router
  .route('/:id')
  .get(getProduct)
  .put(protect, productValidation, updateProduct)
  .delete(protect, deleteProduct);

router.post('/:id/favorite', protect, addToFavorites);
router.delete('/:id/favorite', protect, removeFromFavorites);

module.exports = router;

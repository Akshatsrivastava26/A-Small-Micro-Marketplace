const mongoose = require('mongoose');

/**
 * Product Schema
 * Stores marketplace product information
 */
const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      min: [0, 'Price cannot be negative'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [1000, 'Description cannot be more than 1000 characters'],
    },
    image: {
      type: String,
      required: [true, 'Please provide an image URL'],
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Index for text search on title
 */
productSchema.index({ title: 'text' });

module.exports = mongoose.model('Product', productSchema);

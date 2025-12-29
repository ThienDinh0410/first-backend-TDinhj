// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters'],
    },

    author: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
    },

    description: {
      type: String,
      default: '',
      trim: true,
    },

    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be a positive number'],
    },

    stockQuantity: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock quantity cannot be negative'],
      default: 0,
    },

    // Tham chiếu N-N: Sách có thể thuộc nhiều thể loại
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        // required: [true, 'Product must belong to at least one category']
        // Bỏ comment nếu muốn bắt buộc
      },
    ],

    // Thêm trường ảnh (optional)
    imageUrl: {
      type: String,
      trim: true,
    },

    // Có thể thêm ISBN, NXB... nếu cần
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);

const mongoose = require('mongoose');

// Schema cho Mặt hàng (Embedded Schema)
const orderItemSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false } // Tắt ID riêng cho tài liệu nhúng để tối ưu
);

// Schema đơn hàng
const orderSchema = new mongoose.Schema(
  {
    // Tham chiếu User đã tạo đơn hàng
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Danh sách các mặt hàng đã mua
    items: {
      type: [orderItemSchema],
      required: true,
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ['Pending', 'Delivered', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);

// db.js
const mongoose = require('mongoose');
require('dotenv').config(); // Đọc file .env

const connectDB = async () => {
    try {
        // Kết nối MongoDB bằng biến môi trường
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log('✅ MongoDB connected successfully! Ready for use.');
    } catch (err) {
        console.error('❌ MongoDB connection failed:', err.message);
        process.exit(1); // Thoát ứng dụng nếu kết nối thất bại
    }
};

module.exports = connectDB;

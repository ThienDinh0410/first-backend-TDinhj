/*
====================================
* FILE: index.js  (MAIN SERVER FILE)
* Mô tả: Khởi tạo Express Server,
*       kết nối MongoDB,
*       định tuyến API.
====================================
*/

// -------------------- 1. IMPORT MODULES --------------------
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./db');  // <-- File db.js ở thư mục gốc

// Routers
const userRoutes = require('./routes/userRoutes');

// -------------------- 2. LOAD CONFIG --------------------
dotenv.config();

// -------------------- 3. INIT APP --------------------
const app = express();

// -------------------- 4. CONNECT DATABASE --------------------
connectDB()
    .then(() => console.log("✅ MongoDB connection successful"))
    .catch(err => console.error("❌ MongoDB connection error:", err));

// -------------------- 5. MIDDLEWARE --------------------
app.use(express.json());

// -------------------- 6. API ROUTES --------------------
app.use('/api/v1/users', userRoutes);

// Root route (test server + DB)
app.get('/', (req, res) => {
    res.status(200).json({
        message: "Welcome to User Data Backend API (Week 3)",
        server: "Running",
        database: mongoose.connection.readyState === 1
            ? "MongoDB Connected"
            : "MongoDB Disconnected"
    });
});

// -------------------- 7. START SERVER --------------------
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
});

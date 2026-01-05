// index.js (Cập nhật)

// ... (code cũ) ...
const connectDB = require('./db');

// ===== IMPORT CÁC ROUTER =====
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes'); // <-- THÊM DÒNG NÀY

// ... (code cũ) ...

app.use(express.json());

// ===== ĐỊNH TUYẾN (API ROUTES) =====
app.use('/api/v1/auth', authRoutes); // <-- THÊM DÒNG NÀY (CHO Register, Login)
app.use('/api/v1/users', userRoutes);

// ... (code còn lại) ...

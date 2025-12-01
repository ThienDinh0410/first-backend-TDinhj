const express = require('express');
const app = express();
const userRoutes = require('./routes/userRoutes');

app.use(express.json()); // Middleware đọc dữ liệu JSON
app.use('/api/v1/users', userRoutes); // Gắn router

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
});

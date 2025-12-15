const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Chào mừng đến với API Dữ liệu Người dùng!' });
});

app.get('/api/v1/status', (req, res) => {
  res.status(200).json({
    service: 'User Data API',
    version: '1.0',
    health: 'Good',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});
j
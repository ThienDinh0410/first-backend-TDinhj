const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 1. MIDDLEWARE: BẢO VỆ (PROTECT)
exports.protect = async (req, res, next) => {
  let token;

  // 1. Kiểm tra header Authorization có tồn tại & bắt đầu bằng "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 2. Lấy token (bỏ chữ "Bearer")
      // VD: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
      token = req.headers.authorization.split(' ')[1];

      // 3. Giải mã token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Lấy user từ DB theo id trong token
      req.user = await User.findById(decoded.id).select('-password');

      // 5. Cho phép đi tiếp
      next();
    } catch (error) {
      return res.status(401).json({
        message: 'Không có quyền truy cập, token không hợp lệ',
      });
    }
  }

  // 6. Nếu không có token
  if (!token) {
    return res.status(401).json({
      message: 'Không có quyền truy cập, không tìm thấy token',
    });
  }
};
// 2. MIDDLEWARE: PHÂN QUYỀN (AUTHORIZE)
exports.authorize = (...roles) => {
  return (req, res, next) => {
    // Phải chạy sau protect
    if (!req.user) {
      return res.status(401).json({
        message: 'Lỗi không xác định được người dùng',
      });
    }

    // Kiểm tra role
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Vai trò ${req.user.role} không có quyền thực hiện chức năng này`,
      });
    }

    // Có quyền → đi tiếp
    next();
  };
};


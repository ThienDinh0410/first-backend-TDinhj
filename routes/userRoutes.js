const express = require('express');
const router = express.Router();

/**
 * 1. ENDPOINT: Lấy danh sách người dùng (READ ALL)
 * Phương thức: GET
 * Đường dẫn cuối cùng: /api/v1/users/
 */
router.get('/', (req, res) => {
  // GIẢ LẬP: Trả về mảng dữ liệu người dùng ảo
  const userList = [
    { id: 1, username: "Alice" },
    { id: 2, username: "Bob" }
  ];

  // Luôn trả về 200 OK khi đọc thành công
  res.status(200).json({
    message: "Lấy danh sách người dùng thành công (200 OK)",
    data: userList
  });
});

/**
 * 2. ENDPOINT: Tạo người dùng mới (CREATE)
 * Phương thức: POST
 * Đường dẫn cuối cùng: /api/v1/users/
 */
router.post('/', (req, res) => {
  // Dữ liệu người dùng được gửi từ client nằm trong req.body
  const userData = req.body;

  // Luôn trả về 201 Created khi tạo mới thành công
  res.status(201).json({
    message: "Người dùng đã được tạo thành công (201 Created)",
    receivedData: userData
  });
});

/**
 * 3. ENDPOINT: Lấy chi tiết người dùng (READ ONE)
 * Phương thức: GET
 * Đường dẫn cuối cùng: /api/v1/users/:id
 */
router.get('/:id', (req, res) => {
  const userId = req.params.id;

  // LOGIC ẢO: chỉ ID = 1 là tồn tại
  if (userId === "1") {
    res.status(200).json({
      message: `Lấy chi tiết người dùng ID ${userId} thành công (200 OK)`,
      data: {
        id: userId,
        username: "Alice",
        email: "alice@dev.com",
        status: "active"
      }
    });
  } else {
    res.status(404).json({
      message: `Không tìm thấy người dùng có ID ${userId} (404 Not Found)`
    });
  }
});

/**
 * 4. ENDPOINT: Cập nhật người dùng (UPDATE)
 * Phương thức: PUT
 * Đường dẫn cuối cùng: /api/v1/users/:id
 */
router.put('/:id', (req, res) => {
  const userId = req.params.id;
  const updateData = req.body;

  // LOGIC ẢO: luôn cập nhật thành công
  res.status(200).json({
    message: `Cập nhật người dùng ID ${userId} thành công (200 OK)`,
    updatedData: updateData
  });
});

/**
 * 5. ENDPOINT: Xóa người dùng (DELETE)
 * Phương thức: DELETE
 * Đường dẫn cuối cùng: /api/v1/users/:id
 */
router.delete('/:id', (req, res) => {
  const userId = req.params.id;

  // LOGIC ẢO: luôn xóa thành công
  res.status(204).send();
});

module.exports = router;

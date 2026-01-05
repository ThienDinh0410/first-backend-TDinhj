// routes/userRoutes.js

const express = require("express");
const router = express.Router();
const User = require("../models/userModel");

// --------------------------------------
// ❌ ĐÃ XÓA ENDPOINT TẠO USER (POST /)
// Vì chức năng này đã chuyển sang authRoutes.js
// --------------------------------------

// --------------------------------------
// 1. ENDPOINT: LẤY DANH SÁCH NGƯỜI DÙNG (READ ALL)
// GET /api/v1/users
// --------------------------------------
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      message: "Lấy danh sách user thành công!",
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      message: "Lấy danh sách user thất bại!",
      error: err.message,
    });
  }
});

// --------------------------------------
// 2. ENDPOINT: LẤY USER THEO ID (READ ONE)
// GET /api/v1/users/:id
// --------------------------------------
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user!" });
    }

    res.status(200).json({
      message: "Lấy user thành công!",
      data: user,
    });
  } catch (err) {
    res.status(400).json({
      message: "Lấy user thất bại!",
      error: err.message,
    });
  }
});

// --------------------------------------
// 3. ENDPOINT: CẬP NHẬT USER (UPDATE)
// PUT /api/v1/users/:id
// --------------------------------------
router.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "Không tìm thấy user!" });
    }

    res.status(200).json({
      message: "Cập nhật user thành công!",
      data: updatedUser,
    });
  } catch (err) {
    res.status(400).json({
      message: "Cập nhật user thất bại!",
      error: err.message,
    });
  }
});

// --------------------------------------
// 4. ENDPOINT: XÓA USER (DELETE)
// DELETE /api/v1/users/:id
// --------------------------------------
router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ message: "Không tìm thấy user!" });
    }

    res.status(200).json({
      message: "Xóa user thành công!",
    });
  } catch (err) {
    res.status(400).json({
      message: "Xóa user thất bại!",
      error: err.message,
    });
  }
});

module.exports = router;

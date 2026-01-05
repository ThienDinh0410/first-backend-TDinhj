// routes/userRoutes.js

const express = require("express");
const router = express.Router();
const User = require("../models/userModel");

// IMPORT MIDDLEWARE
const { protect, authorize } = require("../middleware/authMiddleware");

// --------------------------------------
// 1. LẤY DANH SÁCH NGƯỜI DÙNG (ADMIN ONLY)
// GET /api/v1/users
// --------------------------------------
router.get(
  "/",
  protect,
  authorize("admin"),
  async (req, res) => {
    try {
      const users = await User.find();
      res.status(200).json({
        message: "Lấy danh sách user thành công! (Admin)",
        data: users,
      });
    } catch (err) {
      res.status(500).json({
        message: "Lấy danh sách user thất bại!",
        error: err.message,
      });
    }
  }
);

// --------------------------------------
// 2. LẤY USER THEO ID (ADMIN ONLY)
// GET /api/v1/users/:id
// --------------------------------------
router.get(
  "/:id",
  protect,
  authorize("admin"),
  async (req, res) => {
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
  }
);

// --------------------------------------
// 3. CẬP NHẬT USER
// ADMIN → cập nhật mọi user
// USER → chỉ cập nhật chính mình
// PUT /api/v1/users/:id
// --------------------------------------
router.put(
  "/:id",
  protect,
  async (req, res) => {
    try {
      // Nếu không phải admin và không phải chính mình → chặn
      if (
        req.user.role !== "admin" &&
        req.user._id.toString() !== req.params.id
      ) {
        return res.status(403).json({
          message: "Bạn không có quyền cập nhật user này!",
        });
      }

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
  }
);

// --------------------------------------
// 4. XÓA USER (ADMIN ONLY)
// DELETE /api/v1/users/:id
// --------------------------------------
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  async (req, res) => {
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
  }
);

module.exports = router;

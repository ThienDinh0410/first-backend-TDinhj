const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Lấy danh sách user
router.get('/', async (req, res) => {
    try {
        const users = await User.find().select('-passwordHash'); // ẩn mật khẩu
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Lấy user theo ID
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-passwordHash');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Tạo user mới (POST)
router.post('/', async (req, res) => {
    try {
        const newUser = await User.create(req.body);

        const userObj = newUser.toObject();
        delete userObj.passwordHash; // ẩn passwordHash

        res.status(201).json({
            message: "Tạo User thành công!",
            data: userObj
        });
    } catch (err) {
        res.status(400).json({
            message: "Tạo User thất bại",
            error: err.message
        });
    }
});

// Cập nhật user
router.put('/:id', async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).select('-passwordHash');

        if (!updatedUser) return res.status(404).json({ message: 'User not found' });

        res.json(updatedUser);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Xóa user
router.delete('/:id', async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) return res.status(404).json({ message: 'User not found' });
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;


const express = require('express');
const router = express.Router();

const { createUser, getUsers } = require('../controllers/userController');

// Lấy danh sách user
router.get('/', getUsers);

// Tạo user mới
router.post('/', createUser);

module.exports = router;


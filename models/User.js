const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        trim: true,
        minlength: [3, 'Username must be at least 3 characters long']
    },

    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please enter a valid email address'
        ]
    },

    passwordHash: {
        type: String,
        required: [true, 'PasswordHash is required']
    },

    profile: {
        fullName: {
            type: String,
            default: '',
            trim: true
        },
        phone: {
            type: String,
            default: '',
            trim: true
        }
    },

    role: {
        type: String,
        enum: {
            values: ['user', 'admin'],
            message: '{VALUE} is not a supported role'
        },
        default: 'user'
    },

    cart: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cart'
    },

    orders: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Order'
        }
    ],

    wishlist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Wishlist'
    }

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

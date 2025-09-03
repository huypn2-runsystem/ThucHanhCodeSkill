const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    password: { type: String, required: true},
    fullName: { type: String, required: false, min: 1, max: 60 },
    birthDate: { 
        type: String,
        required: false
    },
    email: { 
        type: String, 
        required: false, 
        unique: false, 
        validate: {
            validator: (v) => v ? /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/.test(v) : true, // Kiểm tra email chỉ khi có giá trị
            message: props => `${props.value} không phải là email hợp lệ!`
        }
    },
    avatar: { type: String },
    phoneNumber: { 
        type: String, 
        required: true, 
        unique: true,
        validate: {
            validator: (v) => /\d{10}/.test(v),
            message: props => `${props.value} không phải số điện thoại hợp lệ!`
        }
    },
    gender: { 
        type: String,
        enum: ['male', 'female', 'other'], 
        required: false
    },
    status: { type: String, default: 'offline' },
    otp: String,
    otpExpires: Date,
     qrImageUrl: {
    type: String,
    default: null,
  },
}, { collection: 'user' });

module.exports = mongoose.model('User', UserSchema);

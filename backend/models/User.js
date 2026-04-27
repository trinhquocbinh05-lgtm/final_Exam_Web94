import mongoose from 'mongoose';
import dbConnection from '../config/db.js';

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        phoneNumber: {
            type: String,
        },
        address: {
            type: String,
        },
        identity: {
            type: String,
        },
        dob: {
            type: Date,
        },
        isDeleted: {
            type: Boolean,
            default: false,
        },
        role: {
            type: String,
            enum: ['STUDENT', 'TEACHER', 'ADMIN'],
            required: true,
        },
    },
    {
        timestamps: true, // Tự động thêm createdAt và updatedAt
    }
);

// Tạo model User dựa trên connection đã tạo
const User = mongoose.model('User', userSchema);

export default User;

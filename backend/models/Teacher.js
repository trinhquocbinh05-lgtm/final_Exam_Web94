import mongoose from 'mongoose';
import dbConnection from '../config/db.js';


const generateRandom10Digits = () => {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
};

const degreeSchema = new mongoose.Schema(
    {
        type: { type: String, required: true },
        school: { type: String, required: true },
        major: { type: String, required: true },
        year: { type: Number, required: true },
        isGraduated: { type: Boolean, required: true },
    },
    { _id: false }
);

const teacherSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        isDeleted: {
            type: Boolean,
            default: false,
        },
        code: {
            type: String,
            unique: true,
            default: generateRandom10Digits,
        },
        startDate: {
            type: Date,
        },
        endDate: {
            type: Date,
        },
        teacherPositionsId: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'TeacherPosition',
            },
        ],
        degrees: [degreeSchema],
    },
    {
        timestamps: true,
    }
);


const Teacher = mongoose.model('Teacher', teacherSchema);

export default Teacher;

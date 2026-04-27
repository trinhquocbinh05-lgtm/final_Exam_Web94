import Teacher from '../models/Teacher.js';
import User from '../models/User.js';

// GET /api/teachers
export const getTeachers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const teachers = await Teacher.find({ isDeleted: false })
            .populate('userId', 'name email phoneNumber address')
            .populate('teacherPositionsId', 'name code')
            .skip(skip)
            .limit(limit);
        
        const total = await Teacher.countDocuments({ isDeleted: false });

        res.status(200).json({
            success: true,
            data: teachers,
            total,
            currentPage: page,
            totalPages: Math.ceil(total / limit)
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Lỗi khi lấy danh sách giáo viên', error: error.message });
    }
};

// POST /api/teachers
export const createTeacher = async (req, res) => {
    try {
        const { name, email, phoneNumber, address, identity, dob, teacherPositionsId, degrees } = req.body;

        // 1. Kiểm tra email đã tồn tại trong bảng User chưa
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email đã tồn tại trong hệ thống' });
        }

        // 2. Tạo User mới
        const newUser = new User({
            name,
            email,
            phoneNumber,
            address,
            identity,
            dob,
            role: 'TEACHER'
        });
        const savedUser = await newUser.save();

        // 3. Tạo Teacher liên kết với User vừa tạo
        const newTeacher = new Teacher({
            userId: savedUser._id,
            teacherPositionsId: teacherPositionsId || [],
            degrees: degrees || []
        });
        const savedTeacher = await newTeacher.save();

        res.status(201).json({
            success: true,
            data: savedTeacher,
            message: 'Tạo giáo viên thành công'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Lỗi server khi tạo giáo viên', error: error.message });
    }
};

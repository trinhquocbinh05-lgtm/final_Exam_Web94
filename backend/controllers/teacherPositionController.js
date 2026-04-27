import TeacherPosition from '../models/TeacherPosition.js';

// GET /teacher-positions: Lấy danh sách vị trí công tác chưa bị xóa
export const getTeacherPositions = async (req, res) => {
    try {
        const positions = await TeacherPosition.find({ isDeleted: false });
        res.status(200).json({
            success: true,
            data: positions,
            message: 'Lấy danh sách vị trí công tác thành công'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách vị trí công tác',
            error: error.message
        });
    }
};

// POST /teacher-positions: Tạo mới một vị trí công tác
export const createTeacherPosition = async (req, res) => {
    try {
        const { name, code, des, isActive } = req.body;

        // Yêu cầu bắt buộc các trường cần thiết
        if (!name || !code) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp đầy đủ name và code'
            });
        }

        // Logic kiểm tra trùng lặp code
        const existingPosition = await TeacherPosition.findOne({ code });
        if (existingPosition) {
            return res.status(400).json({
                success: false,
                message: 'Mã vị trí (code) đã tồn tại, vui lòng chọn mã khác'
            });
        }

        // Tạo bản ghi mới
        const newPosition = new TeacherPosition({
            name,
            code,
            des,
            isActive: isActive !== undefined ? isActive : true
        });

        const savedPosition = await newPosition.save();

        res.status(201).json({
            success: true,
            data: savedPosition,
            message: 'Tạo vị trí công tác thành công'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi tạo vị trí công tác',
            error: error.message
        });
    }
};

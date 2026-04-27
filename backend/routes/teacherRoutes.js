import express from 'express';
import { getTeachers, createTeacher } from '../controllers/teacherController.js';

const router = express.Router();

// Route: GET /teachers
router.get('/', getTeachers);

// Route: POST /teachers
router.post('/', createTeacher);

export default router;

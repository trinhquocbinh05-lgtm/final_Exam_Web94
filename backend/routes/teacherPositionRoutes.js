import express from 'express';
import { getTeacherPositions, createTeacherPosition } from '../controllers/teacherPositionController.js';

const router = express.Router();

// Route: GET /teacher-positions
router.get('/', getTeacherPositions);

// Route: POST /teacher-positions
router.post('/', createTeacherPosition);

export default router;

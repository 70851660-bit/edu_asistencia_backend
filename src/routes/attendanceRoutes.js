import { Router } from 'express';
import { verifyToken, checkRole } from '../controllers/authController.js';
import { takeAttendance, getAttendanceReport } from '../controllers/attendanceController.js';

const router = Router();

// Todos pueden ver reportes (especialmente el rol 'reportes')
router.get('/report', verifyToken, getAttendanceReport);
// Solo Admin y Gestor toman asistencia
router.post('/', verifyToken, checkRole('admin', 'gestor'), takeAttendance);

export default router;
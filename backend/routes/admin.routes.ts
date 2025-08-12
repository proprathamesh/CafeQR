import express from 'express';
import {
  adminLogin,
  getPendingCafeRequests,
  approveCafe,
  rejectCafe,
  registerAdmin
} from '../controllers/admin.controller';
import { authenticate, authorizeRoles } from '../middlewares/auth';

const router = express.Router();

router.post('/register', registerAdmin);
router.post('/login', adminLogin);

router.use(authenticate, authorizeRoles('admin'));

router.get('/pendingCafeRequests', getPendingCafeRequests);
router.post('/cafe/:cafeId/approve', approveCafe);
router.post('/cafe/:cafeId/reject', rejectCafe);

export default router;

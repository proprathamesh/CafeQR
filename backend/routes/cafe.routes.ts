import express from 'express';
import {
  getCafeById,
  getAllCafes,
  updateCafe,
  addCafe,
  deleteCafe
} from '../controllers/cafe.controller';
import { authenticate, authorizeRoles } from '../middlewares/auth';

const router = express.Router();

router.post('/', addCafe); // ✅ Create cafe

router.use(authenticate, authorizeRoles( 'admin', 'owner'));

router.put('/update', updateCafe);
router.get('/:id', getCafeById);
router.get('/', getAllCafes);
router.delete('/cafe/:id', deleteCafe); // ✅ Delete cafe

export default router;

import express from 'express';
import {
  addTable,
  getTablesByCafe,
  removeTable
} from '../controllers/table.controller';
import { authenticate, authorizeRoles } from '../middlewares/auth';

const router = express.Router();

router.use(authenticate, authorizeRoles('admin', 'owner'));

router.post('/', addTable);
router.get('/', getTablesByCafe);
router.delete('/:id', removeTable);

export default router;

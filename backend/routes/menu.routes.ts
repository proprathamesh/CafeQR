import express from 'express';
import {
  createMenuCategory,
  getMenuCategories,
  addMenuItem,
  getMenuItems,
  updateMenuItem,
  deleteMenuItem
} from '../controllers/menu.controller';

import { authenticate, authorizeRoles } from '../middlewares/auth';

const router = express.Router();

router.use(authenticate, authorizeRoles('admin', 'owner'));

router.post('/category', createMenuCategory);
router.get('/category', getMenuCategories);

router.post('/item', addMenuItem);
router.get('/item', getMenuItems);
router.put('/item/:id', updateMenuItem);
router.delete('/item/:id', deleteMenuItem);

export default router;

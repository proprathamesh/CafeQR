import express from 'express';
import { registerChef, registerOwner } from '../controllers/user.controller';
import { authenticate, authorizeRoles } from '../middlewares/auth';

const router = express.Router();

router.use(authenticate, authorizeRoles('admin', 'owner'));


router.post('/owner', registerOwner); // owner registration
router.post('/chef', registerChef); // chef registration

export default router;

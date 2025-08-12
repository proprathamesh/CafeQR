import express from 'express';
import { loginUser } from '../controllers/user.controller';
import { authenticate, authorizeRoles } from '../middlewares/auth';

const router = express.Router();

router.post('/login', loginUser);        // owner or chef login

export default router;

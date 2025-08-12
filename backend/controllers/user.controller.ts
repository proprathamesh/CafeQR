// controllers/auth.controller.ts
import { Request, Response } from 'express';
import { Cafe } from '../models/Cafe';
import { User } from '../models/User';
import jwt from 'jsonwebtoken';

export const registerOwner = async (req: Request, res: Response) => {
  try {
    const user = new User({ ...req.body, role: 'owner' });
    await user.save();
    res.status(201).json({ message: 'Owner registration submitted for approval' });
  } catch (err: any) {
    res.status(400).json({ message: 'Registration failed', error: err.message });
  }
};

export const registerChef = async (req: Request, res: Response) => {
  try {
    const user = new User({ ...req.body, role: 'chef' });
    await user.save();
    res.status(201).json({ message: 'Chef registered successfully' });
  } catch (err: any) {
    res.status(400).json({ message: 'Registration failed', error: err.message });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { phone, password } = req.body;
    const user = await User.findOne({ phone });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (!user.cafeId || !(await Cafe.findById(user.cafeId))?.isApproved) {
      return res.status(403).json({ message: 'Cafe not approved yet' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, cafeId: user.cafeId },
      process.env.JWT_SECRET as string,
      { expiresIn: '1d' }
    );

    res.json({ token, role: user.role });
  } catch (err: any) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

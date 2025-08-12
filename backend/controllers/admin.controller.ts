// controllers/admin.controller.ts
import { Request, Response } from 'express';
import { Admin } from '../models/Admin';
import { Cafe } from '../models/Cafe';
import jwt from 'jsonwebtoken';

export const registerAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const newAdmin = new Admin({ email, password, name });
    await newAdmin.save();

    const token = jwt.sign(
      { id: newAdmin._id, role: 'admin' },
      process.env.JWT_SECRET as string,
      { expiresIn: '1d' }
    );

    res.status(201).json({ message: 'Admin registered successfully', token });
  } catch (error: any) {
    res.status(500).json({ message: 'Admin registration failed', error: error.message });
  }
};

export const adminLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(404).json({ message: 'Admin not found' });

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ message: 'JWT secret not configured' });
  }

  const token = jwt.sign({ id: admin._id, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, role: 'admin' });
};

export const getPendingCafeRequests = async (req: Request, res: Response) => {
  try {
    const pendingCafes = await Cafe.find({ isApproved: false });
    res.json(pendingCafes);
  } catch (err: any) {
    res.status(500).json({ message: 'Failed to fetch pending cafes', error: err.message });
  }
};

export const approveCafe = async (req: Request, res: Response) => {
  try {
    const { cafeId } = req.params;
    await Cafe.findByIdAndUpdate(cafeId, { isApproved: true });
    res.json({ message: 'Cafe approved' });
  } catch (err: any) {
    res.status(500).json({ message: 'Approval failed', error: err.message });
  }
};

export const rejectCafe = async (req: Request, res: Response) => {
  try {
    const { cafeId } = req.params;
    await Cafe.findByIdAndDelete(cafeId);
    res.json({ message: 'Cafe rejected and removed' });
  } catch (err: any) {
    res.status(500).json({ message: 'Rejection failed', error: err.message });
  }
};
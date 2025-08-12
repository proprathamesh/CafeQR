// controllers/cafe.controller.ts
import { Request, Response } from 'express';
import { Cafe } from '../models/Cafe';

export const addCafe = async (req: Request, res: Response) => {
  try {
    const newCafe = new Cafe(req.body);
    await newCafe.save();
    res.status(201).json({ message: 'Cafe registered. Awaiting admin approval.', cafe: newCafe });
  } catch (err: any) {
    res.status(400).json({ message: 'Failed to register cafe', error: err.message });
  }
};

export const deleteCafe = async (req: Request, res: Response) => {
  try {
    const { cafeId } = req.params;
    const deleted = await Cafe.findByIdAndDelete(cafeId);
    if (!deleted) return res.status(404).json({ message: 'Cafe not found' });

    res.json({ message: 'Cafe deleted successfully' });
  } catch (err: any) {
    res.status(500).json({ message: 'Failed to delete cafe', error: err.message });
  }
};

export const getCafeById = async (req: Request, res: Response) => {
  try {
    const cafe = await Cafe.findById(req.params.id);
    if (!cafe) return res.status(404).json({ message: 'Cafe not found' });
    res.json(cafe);
  } catch (err: any) {
    res.status(500).json({ message: 'Error fetching cafe', error: err.message });
  }
};

export const updateCafe = async (req: Request, res: Response) => {
  try {
    const updated = await Cafe.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Cafe not found for update' });
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ message: 'Error updating cafe', error: err.message });
  }
};

export const getAllCafes = async (req: Request, res: Response) => {
  try {
    const cafes = await Cafe.find();
    res.json(cafes);
  } catch (err: any) {
    res.status(500).json({ message: 'Error fetching cafes', error: err.message });
  }
};

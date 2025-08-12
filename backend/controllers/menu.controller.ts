// controllers/menu.controller.ts
import { Request, Response } from 'express';
import { MenuCategory } from '../models/MenuCategory';
import { MenuItem } from '../models/MenuItem';

interface AuthRequest extends Request {
  user?: {
    id: string;
    role: 'admin' | 'owner' | 'chef';
    cafeId?: string;
  };
}

export const createMenuCategory = async (req: AuthRequest, res: Response) => {
  try {
    const category = new MenuCategory({ ...req.body, cafeId: req.user?.cafeId });
    await category.save();
    res.status(201).json(category);
  } catch (err: any) {
    res.status(400).json({ message: 'Category creation failed', error: err.message });
  }
};

export const getMenuCategories = async (req: AuthRequest, res: Response) => {
  try {
    const categories = await MenuCategory.find({ cafeId: req.user?.cafeId });
    res.json(categories);
  } catch (err: any) {
    res.status(500).json({ message: 'Failed to fetch categories', error: err.message });
  }
};

export const addMenuItem = async (req: AuthRequest, res: Response) => {
  try {
    const item = new MenuItem({ ...req.body, cafeId: req.user?.cafeId });
    await item.save();
    res.status(201).json(item);
  } catch (err: any) {
    res.status(400).json({ message: 'Item creation failed', error: err.message });
  }
};

export const getMenuItems = async (req: AuthRequest, res: Response) => {
  try {
    const items = await MenuItem.find({ cafeId: req.user?.cafeId });
    res.json(items);
  } catch (err: any) {
    res.status(500).json({ message: 'Failed to fetch items', error: err.message });
  }
};

export const updateMenuItem = async (req: AuthRequest, res: Response) => {
  try {
    const item = await MenuItem.findOneAndUpdate(
      { _id: req.params.id, cafeId: req.user?.cafeId },
      req.body,
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err: any) {
    res.status(400).json({ message: 'Item update failed', error: err.message });
  }
};

export const deleteMenuItem = async (req: AuthRequest, res: Response) => {
  try {
    const item = await MenuItem.findOneAndDelete({ _id: req.params.id, cafeId: req.user?.cafeId });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted' });
  } catch (err: any) {
    res.status(500).json({ message: 'Item deletion failed', error: err.message });
  }
};
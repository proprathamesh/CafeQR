// controllers/table.controller.ts
import { Request, Response } from 'express';
import { Table } from '../models/Table';

export const addTable = async (req: Request, res: Response) => {
  try {
    const table = new Table(req.body);
    await table.save();
    res.status(201).json(table);
  } catch (err: any) {
    res.status(400).json({ message: 'Failed to add table', error: err.message });
  }
};

export const getTablesByCafe = async (req: Request, res: Response) => {
  try {
    const tables = await Table.find({ cafeId: req.params.cafeId });
    res.json(tables);
  } catch (err: any) {
    res.status(500).json({ message: 'Failed to fetch tables', error: err.message });
  }
};

export const removeTable = async (req: Request, res: Response) => {
  try {
    await Table.findByIdAndDelete(req.params.id);
    res.json({ message: 'Table removed' });
  } catch (err: any) {
    res.status(500).json({ message: 'Failed to remove table', error: err.message });
  }
};

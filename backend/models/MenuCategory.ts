// models/MenuCategory.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IMenuCategory extends Document {
  name: string;
  cafeId: mongoose.Types.ObjectId;
  sortOrder: number;
}

const menuCategorySchema = new Schema<IMenuCategory>({
  name: { type: String, required: true },
  cafeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cafe', required: true },
  sortOrder: { type: Number, required: true },
});

export const MenuCategory = mongoose.model<IMenuCategory>('MenuCategory', menuCategorySchema);

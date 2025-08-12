// models/MenuItem.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IMenuItem extends Document {
  name: string;
  price: number;
  category: mongoose.Types.ObjectId;
  cafeId: mongoose.Types.ObjectId;
  isAvailable: boolean;
  imageUrl: Text;
}

const menuItemSchema = new Schema<IMenuItem>({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuCategory', required: true },
  cafeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cafe', required: true },
  isAvailable: { type: Boolean, default: true },
  imageUrl: { type: String, required: true },
});

export const MenuItem = mongoose.model<IMenuItem>('MenuItem', menuItemSchema);

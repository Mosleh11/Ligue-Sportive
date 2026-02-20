import mongoose, { Schema, Document } from 'mongoose';

export interface IEquipment extends Document {
  name: string;
  category: string;
  description: string;
  pricePerDay: number;
  stock: number;
  imageUrl: string;
  isAvailable: boolean;
}

const EquipmentSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    pricePerDay: { type: Number, required: true },
    stock: { type: Number, required: true, default: 1 },
    imageUrl: { type: String, required: true },
    isAvailable: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model<IEquipment>('Equipment', EquipmentSchema);
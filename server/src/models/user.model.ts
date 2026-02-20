import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'adhérent' | 'admin';
}

const UserSchema = new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['adhérent', 'admin'], default: 'adhérent' }
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
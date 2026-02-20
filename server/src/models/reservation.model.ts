import mongoose, { Schema, Document } from 'mongoose';

export interface IReservation extends Document {
  user: mongoose.Types.ObjectId;
  equipment: mongoose.Types.ObjectId;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  status: 'confirmée' | 'annulée' | 'terminée';
}

const ReservationSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    equipment: { type: Schema.Types.ObjectId, ref: 'Equipment', required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['confirmée', 'annulée', 'terminée'], default: 'confirmée' }
  },
  { timestamps: true }
);

export default mongoose.model<IReservation>('Reservation', ReservationSchema);
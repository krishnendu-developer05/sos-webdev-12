import mongoose from 'mongoose';

export interface IBooking extends mongoose.Document {
  patient: mongoose.Types.ObjectId; // Reference to User
  ambulance?: mongoose.Types.ObjectId; // Reference to Ambulance
  hospital?: mongoose.Types.ObjectId; // Reference to Hospital
  symptoms: string[];
  urgency: 'low' | 'medium' | 'high' | 'critical';
  ambulanceType: 'basic' | 'advanced' | 'icu';
  status: 'pending' | 'accepted' | 'en_route' | 'arrived' | 'completed' | 'cancelled';
  patientLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new mongoose.Schema<IBooking>({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ambulance: { type: mongoose.Schema.Types.ObjectId, ref: 'Ambulance' },
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital' },
  symptoms: [{ type: String, required: true }],
  urgency: { type: String, enum: ['low', 'medium', 'high', 'critical'], required: true },
  ambulanceType: { type: String, enum: ['basic', 'advanced', 'icu'], required: true },
  status: { type: String, enum: ['pending', 'accepted', 'en_route', 'arrived', 'completed', 'cancelled'], default: 'pending' },
  patientLocation: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String, required: true },
  },
  notes: String,
}, {
  timestamps: true,
});

export default mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);
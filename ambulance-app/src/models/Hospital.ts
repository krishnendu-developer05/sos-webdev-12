import mongoose from 'mongoose';

export interface IHospital extends mongoose.Document {
  name: string;
  email: string;
  phone: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  specialties: string[];
  googleRating: number;
  totalBeds: number;
  availableBeds: number;
  isOnline: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const HospitalSchema = new mongoose.Schema<IHospital>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String, required: true },
  },
  specialties: [{ type: String }],
  googleRating: { type: Number, min: 0, max: 5, default: 0 },
  totalBeds: { type: Number, required: true },
  availableBeds: { type: Number, required: true },
  isOnline: { type: Boolean, default: false },
}, {
  timestamps: true,
});

export default mongoose.models.Hospital || mongoose.model<IHospital>('Hospital', HospitalSchema);
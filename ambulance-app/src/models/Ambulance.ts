import mongoose from 'mongoose';

export interface IAmbulance extends mongoose.Document {
  type: 'basic' | 'advanced' | 'icu';
  driver: mongoose.Types.ObjectId; // Reference to User
  licensePlate: string;
  location: {
    lat: number;
    lng: number;
  };
  isAvailable: boolean;
  equipment: string[];
  createdAt: Date;
  updatedAt: Date;
}

const AmbulanceSchema = new mongoose.Schema<IAmbulance>({
  type: { type: String, enum: ['basic', 'advanced', 'icu'], required: true },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  licensePlate: { type: String, required: true, unique: true },
  location: {
    lat: Number,
    lng: Number,
  },
  isAvailable: { type: Boolean, default: true },
  equipment: [{ type: String }],
}, {
  timestamps: true,
});

export default mongoose.models.Ambulance || mongoose.model<IAmbulance>('Ambulance', AmbulanceSchema);
import mongoose from 'mongoose';

const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'] },
});

// Use existing model or create a new one
export default mongoose.models.Contact || mongoose.model('Contact', ContactSchema);
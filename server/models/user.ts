import mongoose, { Schema, Document, Model } from 'mongoose';

export interface Iuser extends Document {
  name: string;
  email: string;
  password: string;
}

const userSchema: Schema<Iuser> = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const userModel: Model<Iuser> = mongoose.model<Iuser>('User', userSchema);

export default userModel;

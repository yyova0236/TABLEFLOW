import { Schema, model, Document } from "mongoose";
import {StaffRole} from "@/db/enums";

export interface IStaff extends Document {
  name: string;
  email: string;
  password_hash: string;
  role: StaffRole;
  photo_url?: string;
  is_working: boolean;
  created_at: Date;
}

const staffSchema = new Schema<IStaff>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true },
  role: { type: String, enum: Object.values(StaffRole), required: true },
  photo_url: { type: String },
  is_working: { type: Boolean, default: false },
  created_at: { type: Date, default: () => new Date() },
});

export const StaffModel = model<IStaff>("Staff", staffSchema);

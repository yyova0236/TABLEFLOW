import {Schema, model, Document, Types} from "mongoose";
import {StaffRole} from "@/db/enums";
import {Staff} from "@/db";

export interface IStaff extends Staff, Document<Types.ObjectId> {}

const staffSchema = new Schema<IStaff>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: Object.values(StaffRole), required: true },
  photoUrl: { type: String },
  isWorking: { type: Boolean, default: false },
  createdAt: { type: Date, default: () => new Date() },
});

export const StaffModel = model<IStaff>("Staff", staffSchema);

import {StaffModel} from "@/db";
import {Staff} from "./auth.types";

export default class AuthRepo {
  async findStaffByEmail(emailToFind: string): Promise<Staff | null> {
    const result = await StaffModel.findOne({email: emailToFind}).exec();
    if (!result) return null;
    const obj = result.toObject();

  return {
    ...obj,
    id: obj._id.toString(),
    createdAt: obj.createdAt.toISOString(),
  };
  }

  async findStaff(id: string): Promise<Staff | null> {
    const result = await StaffModel.findById(id).exec();
    if (!result) return null;
    return {
      ...result,
      id: result._id.toString(),
      createdAt: result.createdAt.toISOString(),
    }
  }

  async setPassword(id: string, passwordHash: string): Promise<Staff> {
    const result = await StaffModel.findByIdAndUpdate(id, { passwordHash }, { new: false }).exec();
    if (!result) throw new Error("StaffNotFound");
    return {
      ...result,
      id: result._id.toString(),
      createdAt: result.createdAt.toISOString(),
    }
  }
}
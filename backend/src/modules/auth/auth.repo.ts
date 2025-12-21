import {StaffModel} from "@/db";
import {Staff} from "./auth.types";

export default class AuthRepo {
  async findStaffByEmail(emailToFind: string): Promise<Staff | null> {
    const result = await StaffModel.findOne({email: emailToFind}).exec();
    if (!result) return null;
    return {
      ...result,
      id: result._id.toString(),
      createdAt: result.createdAt.toISOString(),
    };
  }
}
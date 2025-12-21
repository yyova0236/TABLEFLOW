import bcrypt from "bcrypt";
import {LoginRequest, Staff} from "./auth.types";

import AuthRepo from "./auth.repo";

export default class AuthService {
  private repo = new AuthRepo();

  async login(data: LoginRequest): Promise<Staff | null> {
    const existingRecord = await this.repo.findStaffByEmail(data.email);
    if (!existingRecord) return null;
    if (!existingRecord.passwordHash) return null;
    if (!(await bcrypt.compare(data.password, existingRecord.passwordHash))) return null;
    return existingRecord;
  }
}
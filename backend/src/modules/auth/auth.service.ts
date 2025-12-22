import bcrypt from "bcrypt";
import {LoginRequest, Staff} from "./auth.types";

import AuthRepo from "./auth.repo";
import {PasswordAlreadyExistsError, UserDoesNotExistError} from "@/utils/errors";

export default class AuthService {
  private repo = new AuthRepo();

  async login(data: LoginRequest): Promise<Staff | null> {
    const existingRecord = await this.repo.findStaffByEmail(data.email);
    if (!existingRecord) return null;
    if (!existingRecord.passwordHash) return null;
    if (!(await bcrypt.compare(data.password, existingRecord.passwordHash))) return null;
    return existingRecord;
  }

  async setPassword(id: string, password: string): Promise<Staff | null> {
    const existingRecord = await this.repo.findStaff(id);
    if (!existingRecord) throw new UserDoesNotExistError();
    if (existingRecord.passwordHash) throw new PasswordAlreadyExistsError();
    const passwordHash = await bcrypt.hash(password, 10);
    return await this.repo.setPassword(id, passwordHash);
  }
}
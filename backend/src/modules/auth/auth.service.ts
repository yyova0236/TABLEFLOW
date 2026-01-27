import bcrypt from "bcrypt";
import {LoginRequest, Staff} from "./auth.types";

import AuthRepo from "./auth.repo";
import {PasswordAlreadyExistsError, PasswordIsNotSetError, UserDoesNotExistError, PasswordsDoNotMatchError, RoleIsUndefinedError} from "@/utils/errors";
import { StaffRole } from "@/db/enums";

export default class AuthService {
  private repo = new AuthRepo();

  async getRole(id: string): Promise<StaffRole> {
    const user = await this.repo.findStaff(id);
    if (!user) throw new UserDoesNotExistError();
    if (!user.role) throw new RoleIsUndefinedError();
    return user?.role;
  }

  async login(data: LoginRequest): Promise<Staff> {
    const existingRecord = await this.repo.findStaffByEmail(data.email);
    if (!existingRecord) throw new UserDoesNotExistError();
    if (!existingRecord.passwordHash) throw new PasswordIsNotSetError();
    if (!(await bcrypt.compare(data.password, existingRecord.passwordHash))) throw new PasswordsDoNotMatchError();
    
    // check if the role matches
    if (existingRecord.role !== data.role) throw new PasswordsDoNotMatchError();
    
    return existingRecord;
  }

  async setPassword(id: string, password: string): Promise<Staff | null> {
    const existingRecord = await this.repo.findStaff(id);
    if (!existingRecord) throw new UserDoesNotExistError();
    if (existingRecord.passwordHash) throw new PasswordAlreadyExistsError();
    const passwordHash = await bcrypt.hash(password, 10);
    return await this.repo.setPassword(id, passwordHash);
  }

  async changePassword(id: string, currentPassword: string, newPassword: string): Promise<void> {
    const existingRecord = await this.repo.findStaff(id);
    if (!existingRecord) throw new UserDoesNotExistError();
    const currentPasswordHash = await bcrypt.hash(currentPassword, 10);
    if (existingRecord.passwordHash === currentPasswordHash) throw new PasswordsDoNotMatchError();
    const newPasswordHash = await bcrypt.hash(newPassword, 10);
    await this.repo.setPassword(id, newPasswordHash);
  }
}
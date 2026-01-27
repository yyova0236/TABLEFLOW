import { StaffRole } from "@/db/enums";

export interface CreateUserRequest {
    name: string;
    email: string;
    role: StaffRole;
    photoUrl?: string;
}

export interface CreateUserData extends CreateUserRequest {
    passwordHash: string;
}

export interface CreateUserResponse extends CreateUserRequest {
    id: string;
    isWorking: false;
}
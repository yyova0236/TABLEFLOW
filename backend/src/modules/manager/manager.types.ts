import { StaffRole } from "@/db/enums";

// ========================== STAFF ==========================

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

// ========================== TABLES =========================

export interface CreateTableRequest {
    name: string;
    seats: number;
    label?: string;
}

export interface UpdateTableRequest {
    id: string;
    name?: string;
    seats?: number;
    label?: string;
}

// ======================== CATEGORIES =======================


export interface CreateCategoryRequest {
    name: string;
}

export interface UpdateCategoryRequest {
    id: string;
    name: string;
}
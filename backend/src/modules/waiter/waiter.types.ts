import { Staff } from "@/db";

export interface User extends Omit<Staff, "passwordHash" | "createdAt"> {
    createdAt: string;
}
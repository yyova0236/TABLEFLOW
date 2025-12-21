import {Staff as DBStaff} from "@/db/types";

export type LoginRequest = {
  email: string;
  password: string;
  role: string;
}

export interface Staff extends Omit<DBStaff, "createdAt"> {
  id: string;
  createdAt: string;
}
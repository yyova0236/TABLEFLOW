import {Table, Booking} from "@/db"

export interface TableDTO extends Table{
  id: string;
}

export interface BookingDTO extends Booking {
  id: string;
}
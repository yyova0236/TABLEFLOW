import {BookingStatus, DayOfWeek, OrderItemStatus, StaffRole} from "@/db/enums";
import {Schema, Types} from "mongoose";

/**
 * Database model types.
 *
 * These interfaces describe the shape of data as it is stored in MongoDB
 * and used inside the data access layer (repositories).
 *
 * They closely reflect the database schema and may contain database-specific
 * types (e.g. ObjectId, Dates, enums).
 *
 * IMPORTANT:
 * - These types are NOT intended to be exposed directly via API responses.
 * - They should be mapped to DTOs or view models before being returned
 *   from services or controllers.
 */

export interface Booking {
  bookingCode: string;
  guestName: string;
  guestEmail: string;
  guestCount: number;
  start: Date;
  end: Date;
  status: BookingStatus;
  tableId: Schema.Types.ObjectId;
  staffId?: Schema.Types.ObjectId;
  createdAt: Date;
}

export interface Dish_DishTag {
  dishId: Types.ObjectId;
  tagId: Types.ObjectId;
}

export interface Dish {
  name: string;
  description: string;
  photoUrl: string;
  price: number;
  prepTimeMinutes: number;
  categoryId: Types.ObjectId;
}

export interface DishTag {
  name: string;
}

export interface Guest {
  name: string;
  bookingId: Types.ObjectId;
}

export interface MenuCategory {
  name: string;
  sortOrder: number;
}

export interface OpeningHours {
  dayOfWeek: DayOfWeek;
  openTime: Date;
  closeTime: Date;
}

export interface OrderItem {
  bookingId: string;
  dishId: string;
  guestId: string;
  quantity: number;
  status: OrderItemStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Staff {
  name: string;
  email: string;
  passwordHash: string;
  role: StaffRole;
  photoUrl?: string | undefined;
  isWorking: boolean;
  createdAt: Date;
}

export interface Table {
  name: string;
  seats: number;
  label?: string | undefined;
}

export interface Restaurant {
  name: string;
  description: string;
  // address
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
  country: string;
  // contacts
  phone: string;
  fax: string;
  email: string;

  createdAt: Date;
  updatedAt: Date;
}
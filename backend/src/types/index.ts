import {
  Table as TableDB,
  Booking as BookingDB,
  MenuCategory as MenuCategoryDB,
  Dish_DishTag as Dish_DishTagDB,
  DishTag as DishTagDB,
  Dish as DishDB, Staff,
} from "@/db"

/**
 * Domain model types.
 *
 * These interfaces represent application-level data used inside the
 * business logic (services).
 *
 * They are derived from database model types but are adapted for convenient
 * usage in the domain layer:
 * - Database-specific identifiers (e.g. ObjectId) are converted to strings
 * - Only fields relevant to business logic are exposed
 *
 * IMPORTANT:
 * - These types are NOT database schemas.
 * - They should NOT be exposed directly via API responses.
 * - They must be mapped to DTOs before being returned by controllers.
 */

export interface Table extends TableDB {
  id: string;
}

export interface Booking extends Omit<BookingDB, "tableId" | "staffId" > {
  id: string;
  tableId: string;
  staffId?: string | undefined;
}

export interface Dish extends Omit<DishDB, "categoryId"> {
  id: string;
  categoryId: string;
}

export interface MenuCategory extends MenuCategoryDB {
  id: string;
}

export interface DishTag extends DishTagDB {
  id: string;
}

export interface Dish_DishTag extends Dish_DishTagDB {
  id: string;
}

export type DayOfWeek = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export interface User extends Omit<Staff, "passwordHash" | "createdAt">{
  createdAt: string;
}
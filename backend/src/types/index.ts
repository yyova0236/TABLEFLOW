import {
  Table as TableDB,
  Booking as BookingDB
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
}
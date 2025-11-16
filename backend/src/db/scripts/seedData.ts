import { IStaff } from "@/db";
import { IMenuCategory} from "@/db";
import {DayOfWeek, StaffRole} from "../enums";
import {ITable} from "@/db";
import {IDishTag} from "../models/DishTag";
import {IOpeningHours} from "../models/OpeningHours";

// --- Categories data ---
export const categories: Partial<IMenuCategory>[] = [
  { name: "Starters", sort_order: 1},
  { name: "Soups", sort_order: 2},
  { name: "Main dishes", sort_order: 3},
  { name: "Side Dishes", sort_order: 4},
  { name: "Salads", sort_order: 5},
  { name: "Burgers", sort_order: 6},
  { name: "Pizza", sort_order: 7},
  { name: "Sauces", sort_order: 8},
  { name: "Desserts", sort_order: 9},
  { name: "Hot Drinks", sort_order: 10},
  { name: "Cold Drinks", sort_order: 11},
  { name: "Alcohol", sort_order: 12},
]

// --- Staff ---
export const staff: Partial<IStaff>[] = [
  { name: "Alice", email: "alice@test.com", password_hash: "hash1", role: StaffRole.manager },
  { name: "Bob", email: "bob@test.com", password_hash: "hash2", role: StaffRole.waiter },
  { name: "Charlie", email: "charlie@test.com", password_hash: "hash3", role: StaffRole.waiter },
  { name: "Dave", email: "dave@test.com", password_hash: "hash4", role: StaffRole.waiter },
  { name: "Eve", email: "eve@test.com", password_hash: "hash5", role: StaffRole.waiter },
];

// --- Tables ---
export const tables: Partial<ITable>[] = [
  { name: "T1", seats: 2, label: "High comfort chairs" },
  { name: "T2", seats: 4, label: "Balcony" },
  { name: "T3", seats: 6 },
  { name: "T4", seats: 2 },
  { name: "T5", seats: 4 },
];

// --- DishTags ---
export const dishTags: Partial<IDishTag>[] = [
  {name: "vegetarian"}, {name: "season"}, {name: "hot deal"}, {name: "favourite"},
  {name: "vegan"}, {name: "gluten-free"}, {name: "lactose-free"}, {name: "halal"},
  {name: "kosher"}, {name: "low-carb"}, {name: "high-protein"}, {name: "nut-free"},
  {name: "spicy"}, {name: "sweet"}, {name: "extra spicy"}, {name: "smoky"},
  {name: "seasonal"}, {name: "new"}, {name: "chef’s special"}, {name: "extra portion"},
]

// --- Opening Hours ---
const open1 = new Date();
open1.setHours(12, 0, 0, 0);

const close1 = new Date();
close1.setHours(22, 0, 0, 0);

const open2 = new Date();
open2.setHours(16, 0, 0, 0);

const close2 = new Date();
close2.setHours(0, 0, 0, 0);

export const openingHours: Partial<IOpeningHours>[] = [
  {day_of_week: DayOfWeek.monday, openTime: open1, closeTime: close1 },
  {day_of_week: DayOfWeek.tuesday, openTime: open1, closeTime: close1 },
  {day_of_week: DayOfWeek.wednesday, openTime: open1, closeTime: close1 },
  {day_of_week: DayOfWeek.thursday, openTime: open1, closeTime: close1 },
  {day_of_week: DayOfWeek.friday, openTime: open1, closeTime: close2 },
  {day_of_week: DayOfWeek.saturday, openTime: open2, closeTime: close2 },
  {day_of_week: DayOfWeek.sunday, openTime: open2, closeTime: close2 },
]
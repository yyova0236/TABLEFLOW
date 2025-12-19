import {IRestaurant, IStaff} from "@/db";
import { IMenuCategory} from "@/db";
import {DayOfWeek, StaffRole} from "../enums";
import {ITable} from "@/db";
import {IDishTag} from "@/db";
import {IOpeningHours} from "@/db";

// --- Restaurant data ---
export const restaurantData: Partial<IRestaurant> = {
  name: "Restaurant",
  description: "Restaurant description",
  street: "Street street",
  houseNumber: "67B",
  postalCode: "45378",
  city: "City",
  country: "Great Britain",
  fax: "34241/2423",
  phone: "23422/3434",
  email: "restaurant@example.com"
}

// --- Categories data ---
export const categories: Partial<IMenuCategory>[] = [
  { name: "Starters", sortOrder: 1},
  { name: "Soups", sortOrder: 2},
  { name: "Main dishes", sortOrder: 3},
  { name: "Side Dishes", sortOrder: 4},
  { name: "Salads", sortOrder: 5},
  { name: "Burgers", sortOrder: 6},
  { name: "Pizza", sortOrder: 7},
  { name: "Sauces", sortOrder: 8},
  { name: "Desserts", sortOrder: 9},
  { name: "Hot Drinks", sortOrder: 10},
  { name: "Cold Drinks", sortOrder: 11},
  { name: "Alcohol", sortOrder: 12},
]

// --- Staff ---
export const staff: Partial<IStaff>[] = [
  { name: "Alice", email: "alice@test.com", passwordHash: "hash1", role: StaffRole.manager },
  { name: "Bob", email: "bob@test.com", passwordHash: "hash2", role: StaffRole.waiter },
  { name: "Charlie", email: "charlie@test.com", passwordHash: "hash3", role: StaffRole.waiter },
  { name: "Dave", email: "dave@test.com", passwordHash: "hash4", role: StaffRole.waiter },
  { name: "Eve", email: "eve@test.com", passwordHash: "hash5", role: StaffRole.waiter },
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
open1.setUTCHours(12, 0, 0, 0);

const close1 = new Date();
close1.setUTCHours(22, 0, 0, 0);

const open2 = new Date();
open2.setUTCHours(15, 0, 0, 0);

const close2 = new Date();
close2.setUTCHours(0, 0, 0, 0);

const open3 = new Date();
open3.setUTCHours(0, 0, 0, 0);

const close3 = new Date();
close3.setUTCHours(0, 0, 0, 0);

export const openingHours: Partial<IOpeningHours>[] = [
  {dayOfWeek: DayOfWeek.monday, openTime: open1, closeTime: close1 },
  {dayOfWeek: DayOfWeek.tuesday, openTime: open1, closeTime: close1 },
  {dayOfWeek: DayOfWeek.wednesday, openTime: open1, closeTime: close1 },
  {dayOfWeek: DayOfWeek.thursday, openTime: open1, closeTime: close1 },
  {dayOfWeek: DayOfWeek.friday, openTime: open2, closeTime: close2 },
  {dayOfWeek: DayOfWeek.saturday, openTime: open2, closeTime: close2 },
  {dayOfWeek: DayOfWeek.sunday, openTime: open3, closeTime: close3 },
]
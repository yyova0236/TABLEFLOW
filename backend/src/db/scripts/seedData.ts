import {IRestaurant, IStaff} from "@/db";
import { IMenuCategory} from "@/db";
import {DayOfWeek, StaffRole} from "../enums";
import {ITable} from "@/db";
import {IDishTag} from "@/db";
import {IOpeningHours} from "@/db";

// --- Restaurant data ---
export const restaurantData: Partial<IRestaurant> = {
  name: "Restaurant",
  description: "Welcome to TableFlow – your premier dining destination in Aachen! Enjoy a diverse menu inspired by Mediterranean flavors, Italian classics, and beloved German dishes. Whether you're here for an intimate dinner, a business meeting, or a special celebration, our team is dedicated to making your experience unforgettable with fresh ingredients, warm hospitality and a cozy atmosphere.",
  street: "Ahornstraße",
  houseNumber: "55",
  postalCode: "52074",
  city: "Aachen",
  country: "Germany",
  fax: "+49 241 765 4321",
  phone: "+49 241 123 4567",
  email: "restaurant@example.com"
}

// --- Categories data ---
export const categories: Partial<IMenuCategory>[] = [
  { name: "Starters", sortOrder: 1},
  { name: "Soups", sortOrder: 2},
  { name: "Main dishes", sortOrder: 3},
  { name: "Side Dishes", sortOrder: 4},
  { name: "Desserts", sortOrder: 5},
  { name: "Hot Drinks", sortOrder: 6},
  { name: "Cold Drinks", sortOrder: 7},
  { name: "Alcohol Drinks", sortOrder: 8},
]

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
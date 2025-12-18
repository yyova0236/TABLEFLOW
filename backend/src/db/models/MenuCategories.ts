import {MenuCategory} from "@/db";
import {Schema, model, Document} from "mongoose";

export interface IMenuCategory extends MenuCategory, Document {}

const menuCategorySchema = new Schema<IMenuCategory>({
  name: {type: String, required: true},
  sortOrder: {type: Number, required: true},
})

export const MenuCategoryModel = model<IMenuCategory>("MenuCategory", menuCategorySchema);
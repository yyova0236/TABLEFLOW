import {Schema, model, Document} from "mongoose";

export interface IMenuCategory extends Document {
  name: string;
  sort_order: number;
}

const menuCategorySchema = new Schema<IMenuCategory>({
  name: {type: String, required: true},
  sort_order: {type: Number, required: true},
})

export const GuestCategoryModel = model<IMenuCategory>("MenuCategory", menuCategorySchema);
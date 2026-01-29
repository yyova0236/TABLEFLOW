import { MenuCategory } from "@/db";
import { Schema, model, Document, Types, Model } from "mongoose";

export interface IMenuCategory extends MenuCategory, Document<Types.ObjectId> {}

const menuCategorySchema = new Schema<IMenuCategory>({
  name: { type: String, required: true },
  sortOrder: { type: Number },
});

menuCategorySchema.pre('save', async function (next) {
  if (this.sortOrder != null) return next();

  const MenuCategoryModel = (this.model<IMenuCategory>('MenuCategory') as unknown) as Model<IMenuCategory>;

  const lastCategory = await MenuCategoryModel
    .findOne({}, { sortOrder: 1 })
    .sort({ sortOrder: -1 })
    .lean();

  this.sortOrder = lastCategory ? lastCategory.sortOrder + 1 : 1;

  next();
});

export const MenuCategoryModel = model<IMenuCategory>("MenuCategory", menuCategorySchema);

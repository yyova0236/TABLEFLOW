import {Dish} from "@/db";
import {Schema, model, Document, Types} from "mongoose";

export interface IDish extends Dish, Document<Types.ObjectId> {}

const dishSchema = new Schema<IDish>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  photoUrl: { type: String, required: true },
  price: { type: Number, required: true },
  prepTimeMinutes: { type: Number, required: true },
  categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
})

export const DishModel = model<IDish>("Dish", dishSchema);
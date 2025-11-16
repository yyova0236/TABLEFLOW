import {Schema, model, Document, Types} from "mongoose";

export interface IDish extends Document {
  name: string;
  description: string;
  photo_url: string;
  price: number;
  prep_time_minutes: number;
  category_id: Types.ObjectId;
}

const dishSchema = new Schema<IDish>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  photo_url: { type: String, required: true },
  price: { type: Number, required: true },
  prep_time_minutes: { type: Number, required: true },
  category_id: { type: Schema.Types.ObjectId, ref: "Category" },
})

export const DishModel = model<IDish>("Dish", dishSchema);
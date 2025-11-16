import {Schema, model, Document} from "mongoose";

export interface IDish extends Document {
  name: string;
  description: string;
  photo_url: string;
  price: number;
  prep_time_minutes: number;
}

const dishSchema = new Schema<IDish>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  photo_url: { type: String, required: true },
  price: { type: Number, required: true },
  prep_time_minutes: { type: Number, required: true },
})

export const DishModel = model<IDish>("Dish", dishSchema);
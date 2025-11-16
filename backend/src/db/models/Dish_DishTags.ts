import {Schema, model, Document} from "mongoose";

export interface IDish_DishTag extends Document {
  dish_id: string;
  tag_id: string;
}

const Dish_DishTagSchema = new Schema<IDish_DishTag>({
  dish_id: {type: String, required: true},
  tag_id: {type: String, required: true},
})

export const Dish_DishTagModel = model<IDish_DishTag>("Dish_DishTag", Dish_DishTagSchema);
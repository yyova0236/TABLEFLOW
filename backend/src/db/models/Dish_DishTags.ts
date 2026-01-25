import {Schema, model, Document, Types} from "mongoose";
import {Dish_DishTag} from "@/db";

export interface IDish_DishTag extends Dish_DishTag, Document<Types.ObjectId> {}

const Dish_DishTagSchema = new Schema<IDish_DishTag>({
  dishId: {type: Schema.Types.ObjectId, required: true},
  tagId: {type: Schema.Types.ObjectId, required: true},
})

export const Dish_DishTagModel = model<IDish_DishTag>("Dish_DishTag", Dish_DishTagSchema);
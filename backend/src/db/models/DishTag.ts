import {Schema, model, Document} from "mongoose";
import {DishTag} from "@/db";

export interface IDishTag extends DishTag, Document {}

const DishTagSchema = new Schema<IDishTag>({
  name: { type: String, required: true },
})

export const DishTagModel = model<IDishTag>("DishTag", DishTagSchema);
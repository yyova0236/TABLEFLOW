import {Schema, model, Document, Types} from "mongoose";
import {DishTag} from "@/db";

export interface IDishTag extends DishTag, Document<Types.ObjectId> {}

const DishTagSchema = new Schema<IDishTag>({
  name: { type: String, required: true },
})

export const DishTagModel = model<IDishTag>("DishTag", DishTagSchema);
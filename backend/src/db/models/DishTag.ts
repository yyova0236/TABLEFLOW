import {Schema, model, Document} from "mongoose";

export interface IDishTag extends Document {
  name: string;
}

const DishTagSchema = new Schema<IDishTag>({
  name: { type: String, required: true },
})

export const DishTagModel = model<IDishTag>("DishTag", DishTagSchema);
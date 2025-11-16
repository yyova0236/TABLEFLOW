import {Schema, model, Document} from "mongoose";
import {OrderItemStatus} from "@/db/enums";

export interface IOrderItem extends Document {
  booking_id: string;
  dish_id: string;
  guest_id: string;
  quantity: number;
  status: OrderItemStatus;
}

const orderItemSchema = new Schema<IOrderItem>({
  booking_id: { type: String, required: true },
  dish_id: { type: String, required: true },
  guest_id: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  status: { type: String, enum: OrderItemStatus, required: true },
})

export const OrderItemsModel = model<IOrderItem>("OrderItem", orderItemSchema);
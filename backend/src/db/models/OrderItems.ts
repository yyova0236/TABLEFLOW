import {Schema, model, Document, Types} from "mongoose";
import {OrderItemStatus} from "@/db/enums";
import {OrderItem} from "@/db";

export interface IOrderItem extends OrderItem, Document<Types.ObjectId> {}

const orderItemSchema = new Schema<IOrderItem>({
  bookingId: { type: String, required: true },
  dishId: { type: String, required: true },
  guestId: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  status: { type: String, enum: OrderItemStatus, required: true },
}, { timestamps: true })

export const OrderItemsModel = model<IOrderItem>("OrderItem", orderItemSchema);
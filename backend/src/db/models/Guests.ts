import {Schema, model, Document} from "mongoose";
import {Guest} from "@/db";

export interface IGuest extends Guest, Document {}

const guestSchema = new Schema({
  name: {type: String, required: true},
  bookingId: {type: Schema.Types.ObjectId, required: true},
})

export const GuestModel = model<IGuest>("Guest", guestSchema);
import {Schema, model, Document} from "mongoose";

export interface IGuest extends Document {
  name: string;
  booking_id: Schema.Types.ObjectId;
}

const guestSchema = new Schema({
  name: {type: String, required: true},
  booking_id: {type: Schema.Types.ObjectId, required: true},
})

export const GuestModel = model<IGuest>("Guest", guestSchema);
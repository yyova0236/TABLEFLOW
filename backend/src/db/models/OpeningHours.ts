import {Schema, model, Document} from "mongoose";
import {DayOfWeek, OrderItemStatus} from "@/db/enums";


export interface IOpeningHours extends Document {
  day_of_week: DayOfWeek;
  openTime: Date;
  closeTime: Date;
}

const OpeningHoursSchema = new Schema<IOpeningHours>({
  day_of_week: {type: String, enum: OrderItemStatus, required: true},
  openTime: {type: Date, required: true},
  closeTime: {type: Date, required: true},
})

export const OpeningHoursModel = model<IOpeningHours>("OpeningHours", OpeningHoursSchema);
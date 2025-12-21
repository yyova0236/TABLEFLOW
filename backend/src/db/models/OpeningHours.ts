import {Schema, model, Document, Types} from "mongoose";
import {DayOfWeek} from "@/db/enums";
import {OpeningHours} from "@/db";


export interface IOpeningHours extends OpeningHours, Document<Types.ObjectId> {}

const OpeningHoursSchema = new Schema<IOpeningHours>({
  dayOfWeek: {type: String, enum: DayOfWeek, required: true},
  openTime: {type: String, required: true},
  closeTime: {type: String, required: true},
})

export const OpeningHoursModel = model<IOpeningHours>("OpeningHours", OpeningHoursSchema);
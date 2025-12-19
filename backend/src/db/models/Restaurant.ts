import {Schema, model, Document, Types} from "mongoose";
import {Restaurant} from "@/db";


export interface IRestaurant extends Restaurant, Document<Types.ObjectId> {}

const RestaurantSchema = new Schema<IRestaurant>({
  name: {type: String, required: true},
  description: {type: String, required: false},
  street: {type: String, required: false},
  houseNumber: {type: String, required: false},
  postalCode: {type: String, required: false},
  city: {type: String, required: false},
  country: {type: String, required: false},
  phone: {type: String, required: false},
  fax: {type: String, required: false},
  email: {type: String, required: false},
}, {timestamps: true});

export const RestaurantModel = model<IRestaurant>("Restaurant", RestaurantSchema);
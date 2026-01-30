import {OpeningHours, OpeningHoursModel, RestaurantModel} from "@/db";
import {OpeningHoursUpdateRequest, RestaurantInfo, RestaurantUpdateRequest, WeekOpeningHours} from "./restaurant.types";
import {DayOfWeek} from "@/types";

export class RestaurantRepo {
  async getInfo(): Promise<RestaurantInfo> {
    const data = await RestaurantModel.findOne({}).lean().exec();
    if (!data) throw new Error("Restaurant not found");
    const {name, description, street, houseNumber, postalCode, city, country, phone, fax, email, ...info} = data;
    return {name, description, street, houseNumber, postalCode, city, country, phone, fax, email};
  }

  async getOpeningHours(day: DayOfWeek): Promise<OpeningHours> {
    const result = await OpeningHoursModel.findOne({dayOfWeek: day}).lean().exec();
    if (!result) throw new Error("Opening Hours not found");
    return result;
  }

  async updateRestaurantInfo(data: RestaurantUpdateRequest) {
    const update = Object.fromEntries(Object.entries(data).filter(([, value]) => value !== undefined));
    if (Object.keys(update).length === 0) return await RestaurantModel.findOne();
    return await RestaurantModel.findOneAndUpdate({}, { $set: update }, { new: true });
  }


  async updateOpeningHours(hours: OpeningHoursUpdateRequest) {
    const updates = Object.entries(hours).map(
      ([dayOfWeek, interval]) => OpeningHoursModel.findOneAndUpdate({ dayOfWeek }, interval)
    );

    await Promise.all(updates);
    return OpeningHoursModel.find();
  }
}
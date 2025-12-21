import {OpeningHours, OpeningHoursModel, RestaurantModel} from "@/db";
import {RestaurantInfo} from "@/modules/restaurant/restaurant.types";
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
}
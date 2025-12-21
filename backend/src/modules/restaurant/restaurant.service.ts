import {OpeningInterval, RestaurantInfo, WeekOpeningHours} from "@/modules/restaurant/restaurant.types";
import {RestaurantRepo} from "@/modules/restaurant/restaurant.repo";
import {dayMap} from "@/utils";

export class RestaurantService {
  private repo = new RestaurantRepo();

  async getRestaurantInfo(): Promise<RestaurantInfo> {
    return await this.repo.getInfo()
  }

  async getOpeningHours(): Promise<WeekOpeningHours> {
    const openingHours: Partial<WeekOpeningHours> = {};

    await Promise.all(
      dayMap.map(async (day) => {
        const hours = await this.repo.getOpeningHours(day);
        openingHours[day] = {openTime: hours.openTime, closeTime: hours.closeTime} as OpeningInterval;
      })
    );

    return openingHours as WeekOpeningHours;
  }
}
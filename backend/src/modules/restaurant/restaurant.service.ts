import {OpeningHoursUpdateRequest, OpeningInterval, RestaurantInfo, RestaurantUpdateRequest, WeekOpeningHours, DayOfWeek} from "./restaurant.types";
import {RestaurantRepo} from "./restaurant.repo";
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
        openingHours[day] = {
          openTime: hours.openTime.toISOString(),
          closeTime: hours.closeTime.toISOString()
        } as OpeningInterval;
      })
    );

    return openingHours as WeekOpeningHours;
  }

  async updateRestaurantInfo(data: RestaurantUpdateRequest) {
    await this.repo.updateRestaurantInfo(data);
  }

  async updateOpeningHours(data: WeekOpeningHours) {
    const result = {} as OpeningHoursUpdateRequest;

    (Object.values(DayOfWeek) as DayOfWeek[]).forEach(day => {
      result[day] = {
        openTime: this.timeToISO(data[day].openTime),
        closeTime: this.timeToISO(data[day].closeTime),
      };
    });

    await this.repo.updateOpeningHours(result);
  }

  private timeToISO(time: string): Date {
    console.log(time);
    const [h, m] = time.split(':');

    const hours = Number(h ?? 0);
    const minutes = Number(m ?? 0);

    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    console.log(date);
    return date
  }
}
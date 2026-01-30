import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@/environments/environment';

export interface OpeningHoursDTO {
  openTime: string;
  closeTime: string;
}

export interface RestaurantDTO {
  name: string;
  description: string;
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
  country: string;
  phone: string;
  fax?: string;
  email: string;
  openingHours: Record<string, OpeningHoursDTO>;
}

export type RestaurantUpdateDTO = Partial<RestaurantDTO> & {
  openingHours?: Record<string, OpeningHoursDTO>;
};

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  private baseUrl = `${environment.apiUrl}/restaurant`;
  private managerBaseUrl = `${environment.apiUrl}/manager/restaurant-info`;

  constructor(private http: HttpClient) {}

  getRestaurantInfo(): Observable<RestaurantDTO> {
    return this.http.get<RestaurantDTO>(this.baseUrl);
  }

  getManagerRestaurantInfo(): Observable<RestaurantDTO> {
    return this.http.get<RestaurantDTO>(this.managerBaseUrl, {withCredentials: true});
  }

  updateRestaurantInfo(payload: RestaurantUpdateDTO): Observable<{message: string}> {
    return this.http.put<{message: string}>(this.managerBaseUrl, payload, {withCredentials: true});
  }
}

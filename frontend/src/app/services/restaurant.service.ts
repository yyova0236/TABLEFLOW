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
  email: string;
  openingHours: Record<string, OpeningHoursDTO>;
}

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  private baseUrl = `${environment.apiUrl}/restaurant`;

  constructor(private http: HttpClient) {}

  getRestaurantInfo(): Observable<RestaurantDTO> {
    return this.http.get<RestaurantDTO>(this.baseUrl);
  }
}

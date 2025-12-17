import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@/environments/environment';

export interface DishDTO {
  id: string;
  name: string;
  price: number;
  photoUrl: string;
  category: string;
  tags: string[];
  description: string;
}

export interface DishDetailsDTO {
  preparationTime: number;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private baseUrl = `${environment.apiUrl}/menu`;  // environment.apiUrl вже має /api

  constructor(private http: HttpClient) {}

  getCategories(): Observable<{ categories: string[] }> {
    return this.http.get<{ categories: string[] }>(`${this.baseUrl}/categories`);
  }

  getDishes(category: string): Observable<{ dishes: DishDTO[] }> {
    return this.http.get<{ dishes: DishDTO[] }>(`${this.baseUrl}/dishes?category=${category}`);
  }

  getDishDetails(id: string): Observable<{ details: DishDetailsDTO }> {
    return this.http.get<{ details: DishDetailsDTO }>(`${this.baseUrl}/dishes/${id}`);
  }
}
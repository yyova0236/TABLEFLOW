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
  private menuBaseUrl = `${environment.apiUrl}/menu`;  // environment.apiUrl вже має /api
  private managerBaseUrl = `${environment.apiUrl}/manager/menu`; 

  constructor(private http: HttpClient) {}

  getCategories(): Observable<{ categories: {id: string, name: string}[] }> {
    return this.http.get<{ categories: {id: string, name: string}[] }>(`${this.menuBaseUrl}/categories`);
  }

  getDishes(category: string): Observable<{ dishes: DishDTO[] }> {
    return this.http.get<{ dishes: DishDTO[] }>(`${this.menuBaseUrl}/dishes?category=${category}`);
  }

  getDishDetails(id: string): Observable<{ details: DishDetailsDTO }> {
    return this.http.get<{ details: DishDetailsDTO }>(`${this.menuBaseUrl}/dishes/${id}`);
  }

  deleteCategory(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.managerBaseUrl}/categories/${id}`, { withCredentials: true });
  }

  deleteDish(id: string): Observable<{message: string}> {
    return this.http.delete<{ message: string }>(`${this.managerBaseUrl}/dishes/${id}`, { withCredentials: true });
  }

  updateCategory(id: string, data: { name: string }): Observable<{message: string, category: {id: string, name: string}}> {
    return this.http.put<{ message: string, category: {id: string, name: string} }>(`${this.managerBaseUrl}/categories/${id}`, data, { withCredentials: true });
  }

  createCategory(data: {name: string}): Observable<{message: string, category: {id: string, name: string}}> {
    return this.http.post<{ message: string, category: {id: string, name: string} }>(`${this.managerBaseUrl}/categories/`, data, { withCredentials: true });
  }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@/environments/environment';

export interface OrderData {
  id: string;
  bookingId: string;
  dishId: string;
  guestId: string;
  quantity: number;
  status: string;
  dishName: string;
  table: string;
  tableName?: string;
  orderTime: number;
  serveTime?: number;
  orderedAt?: string;
  prepTimeMinutes: number;
  preparationTime?: number;
}

export interface OrderDataToUse {
  id: string;
  quantity: number;
  dishName: string;
  tableName?: string;
  orderedAt?: string;
  remainingMinutes: number;
}


@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private kitchenBaseUrl = `${environment.apiUrl}/kitchen`;
  private managerBaseUrl = `${environment.apiUrl}/manager`;

  constructor(private http: HttpClient) {}

  // Returns Array with all items of "orderItems" that have status preparing
  getOrdersForKitchen(): Observable<{ orders: OrderData[] }> {
    return this.http.get<{ orders: OrderData[] }>(`${this.kitchenBaseUrl}/orders`, { withCredentials: true });
  }

  // Returns Array with all items of "orderItems"
  getOrdersForManager(): Observable<{ orders: OrderData[] }> {
    return this.http.get<{ orders: OrderData[] }>(`${this.managerBaseUrl}/orders`, { withCredentials: true });
  }

}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@/environments/environment';


export interface OrderData {
  id: string;
  dishName: string;
  quantity: number;
  table: string;
  status: string;
  orderTime: number;
  serveTime: number;
  prepTimeMinutes: number;
}

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private baseUrl = `${environment.apiUrl}/manager/orders`;

  constructor(private http: HttpClient) {}

  // Returns Array with all items of "orderItems"
  getOrders(): Observable<{ Orders: OrderData[] }> {
    return this.http.get<{ Orders: OrderData[] }>(`${this.baseUrl}/orders`);
  }
}

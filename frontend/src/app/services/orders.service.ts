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
  tableName: string;
  orderedAt: string;
  preparationTime: number;
}

export interface OrderData {
  id: string;
  dishName: string;
  quantity: number;
  table: string;
  status: string;
  orderedAt: string;
  remainingMinutes: number;
}

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private baseUrl = `${environment.apiUrl}/kitchen`;

  constructor(private http: HttpClient) {}

  // Returns Array with all items of "orderItems"
  getOrders(): Observable<{ orders: OrderData[] }> {
    return this.http.get<{ orders: OrderData[] }>(`${this.baseUrl}/orders`);
  }

  // Updates Status to Parameter 'status' containing new Status
  updateStatus(id: string, status: UpdateStatusRequest): Observable<UpdateStatusResponse> {
    return this.http.put<UpdateStatusResponse>(`${this.baseUrl}/orders/${id}`, status);
  }
}

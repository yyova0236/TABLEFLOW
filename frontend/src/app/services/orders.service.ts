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
}

export interface UpdateStatusRequest {
  status: string;
}

export interface UpdateStatusResponse {
  message: string,
  order: OrderData
}

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private baseUrl = `${environment.apiUrl}/kitchen`;

  constructor(private http: HttpClient) {}

  // Returns Array with all items of "orderItems"
  getOrders(): Observable<{ Orders: OrderData[] }> {
    return this.http.get<{ Orders: OrderData[] }>(`${this.baseUrl}/orders`);
  }

  // Updates Status to Parameter 'status' containing new Status
  updateStatus(id: string, status: UpdateStatusRequest): Observable<UpdateStatusResponse> {
    return this.http.put<UpdateStatusResponse>(`${this.baseUrl}/orders/${id}`, status);
  }
}

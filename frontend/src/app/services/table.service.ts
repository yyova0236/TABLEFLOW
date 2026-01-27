import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@/environments/environment';

export interface TableDTO {
  id: string;
  name: string;
  seats: number;
  label?: string;
}

export interface CreateTableDTO {
  name: string;
  seats: number;
  label?: string;
}

export interface UpdateTableDTO {
  name?: string;
  seats?: number;
  label?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TableService {
  private baseUrl = `${environment.apiUrl}/manager/tables`;

  constructor(private http: HttpClient) {}

  getTables(): Observable<{ tables: TableDTO[] }> {
    return this.http.get<{ tables: TableDTO[] }>(this.baseUrl, { withCredentials: true });
  }

  createTable(data: CreateTableDTO): Observable<{ message: string; table: TableDTO }> {
    return this.http.post<{ message: string; table: TableDTO }>(this.baseUrl, data, { withCredentials: true });
  }

  updateTable(tableId: string, data: UpdateTableDTO): Observable<{ message: string; table: TableDTO }> {
    return this.http.put<{ message: string; table: TableDTO }>(`${this.baseUrl}/${tableId}`, data, { withCredentials: true });
  }

  deleteTable(tableId: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/${tableId}`, { withCredentials: true });
  }
}

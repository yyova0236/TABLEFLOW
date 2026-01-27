import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@/environments/environment';

export interface StaffData {
  id: string;
  name: string;
  email: string;
  role: 'manager' | 'waiter' | 'kitchen';
  photo?: string;
  isWorking: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class StaffService {
  private baseUrl = `${environment.apiUrl}/manager`;

  constructor(private http: HttpClient) {}

  // Returns array with all staff members
  getStaff(): Observable<{ staff: StaffData[] }> {
    return this.http.get<{ staff: StaffData[] }>(`${this.baseUrl}/staff`, { withCredentials: true });
  }

  createStaff(staffData: { name: string; email: string; photo: string; role: 'manager' | 'waiter' | 'kitchen' }): Observable<{ staff: StaffData }> {
    return this.http.post<{ staff: StaffData }>(`${this.baseUrl}/staff`, staffData, { withCredentials: true });
  }

  deleteStaff(staffId: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/staff/${staffId}`, { withCredentials: true });
  }
}

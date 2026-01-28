import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@/environments/environment';

export interface StaffData {
  id: string;
  name: string;
  email: string;
  role: 'manager' | 'waiter' | 'kitchen';
  photoUrl?: string;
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

  createStaff(staffData: { name: string; email: string; photoFile?: File; role: 'manager' | 'waiter' | 'kitchen' }): Observable<{ staff: StaffData }> {
  const formData = new FormData();
  formData.append('name', staffData.name);
  formData.append('email', staffData.email);
  formData.append('role', staffData.role);
  if (staffData.photoFile) {formData.append('avatar', staffData.photoFile);}

  return this.http.post<{ staff: StaffData }>(`${this.baseUrl}/staff`, formData, { withCredentials: true });
}

  deleteStaff(staffId: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/staff/${staffId}`, { withCredentials: true });
  }
}

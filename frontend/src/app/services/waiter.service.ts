import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@/environments/environment';

export interface BookingDTO {
  id: string;
  guestName: string;
  guestEmail: string;
  guestCount: string;
  bookingCode: string;
  start: string;
  end: string;
  status: 'availablePending' | 'accepted' | 'inProgress';
  tableName: string;
  seats: number;
}

@Injectable({
  providedIn: 'root',
})
export class WaiterService {
  private apiUrl = `${environment.apiUrl}/waiter`; // Base URL for waiter endpoints

  constructor(private http: HttpClient) {}

  /**
   * Fetches the profile for the currently logged-in waiter.
   */
  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/profile`, { withCredentials: true });
  }

  /**
   * Sends a request to start the waiter's work shift.
   */
  startWork(): Observable<any> {
    return this.http.post(`${this.apiUrl}/start-work`, {}, { withCredentials: true });
  }

  /**
   * Sends a request to finish the waiter's work shift.
   */
  finishWork(): Observable<any> {
    return this.http.post(`${this.apiUrl}/finish-work`, {}, { withCredentials: true });
  }

  getBookings(): Observable<{bookings: BookingDTO[]}> {
    return this.http.get<{bookings: BookingDTO[]}>(`${this.apiUrl}/bookings/forWaiter`, { withCredentials: true });
  }

  deleteBooking(id: string): Observable<{message: string}> {
    return this.http.delete<{message: string}>(`${this.apiUrl}/bookings/${id}`, { withCredentials: true });
  }

  acceptBooking(id: string): Observable<{message: string}> {
    return this.http.post<{message: string}>(`${this.apiUrl}/bookings/accept/${id}`, { withCredentials: true });
  }

  declineBooking(id: string): Observable<{message: string}> {
    return this.http.post<{message: string}>(`${this.apiUrl}/bookings/decline/${id}`, { withCredentials: true });
  }
}

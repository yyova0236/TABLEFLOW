import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@/environments/environment';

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
}

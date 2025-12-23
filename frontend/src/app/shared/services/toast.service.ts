import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  isVisible = false;
  message = '';
  type: 'success' | 'error' = 'success';
  private timeout: any;

  show(message: string, type: 'success' | 'error' = 'success', duration: number = 4000) {
    if (this.timeout) {
      clearTimeout(this.timeout);
    }

    this.message = message;
    this.type = type;
    this.isVisible = true;

    this.timeout = setTimeout(() => {
      this.hide();
    }, duration);
  }

  hide() {
    this.isVisible = false;
  }
}
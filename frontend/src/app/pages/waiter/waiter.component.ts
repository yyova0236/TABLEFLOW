import { Component, OnInit } from '@angular/core';
import { WaiterService } from '../../services/waiter.service';

@Component({
  selector: 'app-waiter',
  standalone: false,
  templateUrl: './waiter.component.html',
  styleUrl: './waiter.component.css',
})
export class WaiterComponent implements OnInit {
  waiterProfile: any = null;
  isLoading = true;
  feedbackMessage = '';

  constructor(private waiterService: WaiterService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading = true;
    this.waiterService.getProfile().subscribe((data) => {
      this.waiterProfile = data;
      this.isLoading = false;
    });
  }

  onStartWork(): void {
    this.waiterService.startWork().subscribe({
      next: (res) => {
        this.feedbackMessage = res.message;
        this.loadProfile(); // Refresh profile to show new status
      },
      error: (err) => {
        this.feedbackMessage = err.error.message || 'An error occurred.';
      },
    });
  }

  onFinishWork(): void {
    this.waiterService.finishWork().subscribe({
      next: (res) => {
        this.feedbackMessage = res.message;
        this.loadProfile(); // Refresh profile to show new status
      },
      error: (err) => {
        this.feedbackMessage = err.error.message || 'An error occurred.';
      },
    });
  }
}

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

  onToggleWorkStatus(): void {
    this.feedbackMessage = ''; // Clear previous feedback
    const action = this.waiterProfile.isWorking
      ? this.waiterService.finishWork()
      : this.waiterService.startWork();

    action.subscribe({
      next: (res: any) => {
        this.feedbackMessage = res.message;
        this.loadProfile(); // Refresh profile to show the updated status
      },
      error: (err: any) => {
        this.feedbackMessage = err.error.message || 'An error occurred.';
      },
    });
  }
}

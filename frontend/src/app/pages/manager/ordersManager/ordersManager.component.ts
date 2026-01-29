import { Component } from '@angular/core';
import { interval, Subject } from 'rxjs';
import { startWith, switchMap, takeUntil } from 'rxjs/operators';
import { OrdersService, OrderData } from '../../../services/orders.service';
import { AuthService } from '@/app/auth/auth.service';


@Component({
  selector: 'app-orders-manager',
  standalone: false,
  templateUrl: './ordersManager.component.html',
  styleUrl: './ordersManager.component.css'
})
export class OrdersManagerComponent {
  // translations
  t = {
    loading: 'MANAGER.LOADING',
    title: 'MANAGER.TITLE',
    subtitle: 'MANAGER.SUBTITLE',
    preparing: 'MANAGER.PREPARING',
    ready: 'MANAGER.READY',
    served: 'MANAGER.SERVED',
    cancelled: 'MANAGER.CANCELLED',
    noOrders: 'MANAGER.NO_ORDERS',
    table: 'MANAGER.TABLE',
    quantity: 'MANAGER.QUANTITY',
    tableHeader: 'MANAGER.TABLE_HEADER',
    quantityHeader: 'MANAGER.QUANTITY_HEADER',
    dishHeader: 'MANAGER.DISH_HEADER',
    orderedAtHeader: 'MANAGER.ORDERED_AT_HEADER',
    statusHeader: 'MANAGER.STATUS_HEADER',
    timeLeftHeader: 'MANAGER.TIME_LEFT_HEADER'
  }

  orders: OrderData[] = [];
  ordersPrep: OrderData[] = [];
  ordersRea: OrderData[] = [];
  ordersServ: OrderData[] = [];
  ordersCan: OrderData[] = [];
  isLoading = true;
  currentTime = Date.now();

  constructor(private ordersService: OrdersService, private authService: AuthService) {}

  private destroy$ = new Subject<void>();
  
  ngOnInit() {
  interval(15000).pipe(
    startWith(0),
    switchMap(() => this.ordersService.getOrdersForManager()),
    takeUntil(this.destroy$)
  ).subscribe({
    next: (response: any) => {
      this.orders = (response.orders ?? []).map((order: any) => ({
        id: order.id,
        quantity: order.quantity,
        status: order.status,
        dishName: order.dishName,
        table: order.tableName ?? order.table,
        orderTime: order.orderedAt ? new Date(order.orderedAt).getTime() : order.orderTime,
        serveTime: order.serveTime,
        prepTimeMinutes: order.preparationTime ?? order.prepTimeMinutes ?? 0
      }));
      this.isLoading = false;
    },
    error: (err: any) => {
      console.error('Failed to load orders:', err);
      this.isLoading = false;
    }
  });
}

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // polling for real-time order retrieval
  // start() {
  //   const intervalId = setInterval(async () => {
  //     this.ordersService.getOrdersForManager().subscribe({
  //       next: (response: any) => {
  //         console.log('Orders from API:', response.orders);
  //         this.orders = (response.orders ?? []).map((order: any) => ({
  //           id: order.id,
  //           quantity: order.quantity,
  //           status: order.status,
  //           dishName: order.dishName,
  //           table: order.tableName ?? order.table,
  //           orderTime: order.orderedAt ? new Date(order.orderedAt).getTime() : order.orderTime,
  //           serveTime: order.serveTime,
  //           prepTimeMinutes: order.preparationTime ?? order.prepTimeMinutes ?? 0
  //         }));

  //         this.isLoading = false;
  //       },
  //       error: (err: any) => {
  //         console.error('Failed to load orders:', err);
  //         this.isLoading = false;
  //       }
  //     });
  //   }, 15000);
  // }

  // format timestamp to HH:MM
  formatTime(timestamp: number): string {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  // get status badge class
  getStatusClass(status: string): string {
    switch(status) {
      case 'preparing':
        return 'bg-bg-warning text-accent-warning rounded-2xl px-3 py-1 font-medium';
      case 'ready':
        return 'bg-success text-accent-success rounded-xl px-3 py-1 font-medium';
      case 'served':
        return 'bg-info text-accent-info rounded-xl px-3 py-1 font-medium';
      case 'cancelled':
        return 'bg-error text-accent-error rounded-xl px-3 py-1 font-medium';
      default:
        return '';
    }
  }

  // get status translation key
  getStatusText(status: string): string {
    switch(status) {
      case 'preparing':
        return 'MANAGER.PREPARING';
      case 'ready':
        return 'MANAGER.READY';
      case 'served':
        return 'MANAGER.SERVED';
      case 'cancelled':
        return 'MANAGER.CANCELLED';
      default:
        return status;
    }
  }

  // check if order is overtime
  isOvertime(timestamp: number, prepTimeMinutes: number): boolean {
    const orderTime = new Date(timestamp).getTime();
    const elapsedMs = this.currentTime - orderTime;
    const targetMs = prepTimeMinutes * 60000;
    return elapsedMs > targetMs;
  }

  // calculate remaining/overtime for preparation
  getTimeElapsed(timestamp: number, prepTimeMinutes: number): string {
    const orderTime = new Date(timestamp).getTime();
    const elapsedMs = this.currentTime - orderTime;
    const targetMs = prepTimeMinutes * 60000; // convert prep time to ms
    const remainingMs = targetMs - elapsedMs;
    
    if (remainingMs > 0) {
      // time left
      const totalSeconds = Math.floor(remainingMs / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      
      if (hours > 0) {
        return `${hours}:${minutes}:${seconds}`;
      } else if (minutes > 0) {
        return `${minutes}:${seconds}`;
      } else {
        return `${seconds} s`;
      }
    } else if (remainingMs === 0) {
      return 'Ready';
    } else {
      // overtime
      const overtimeMs = Math.abs(remainingMs);
      const totalSeconds = Math.floor(overtimeMs / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      
      if (hours > 0) {
        return `+${hours}:${minutes}:${seconds}`;
      } else if (minutes > 0) {
        return `+${minutes}:${seconds}`;
      } else {
        return `+${seconds} s`;
      }
    }
  }
}

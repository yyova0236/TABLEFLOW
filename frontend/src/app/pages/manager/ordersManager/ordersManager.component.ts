import { Component } from '@angular/core';
import { interval, Subject } from 'rxjs';
import { startWith, switchMap, takeUntil } from 'rxjs/operators';
import { OrdersService, OrderData } from '../../../services/orders.service';
import { AuthService } from '@/app/auth/auth.service';
import { getTimeElapsed, isOvertime, formatTime } from '@/app/shared/utils/timer.utils';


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
    // timer
    interval(1000).pipe(
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.currentTime = Date.now();
    });

    // 15 sec fetch orders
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

  formatTime(timestamp: number): string {
    return formatTime(timestamp);
  }

  isOvertime(timestamp: number, prepTimeMinutes: number): boolean {
    return isOvertime(timestamp, this.currentTime, prepTimeMinutes);
  }

  getTimeElapsed(timestamp: number, prepTimeMinutes: number): string {
    return getTimeElapsed(timestamp, this.currentTime, prepTimeMinutes);
  }

  // get status badge class
  getStatusClass(status: string): string {
    switch(status) {
      case 'preparing':
        return 'bg-bg-warning text-accent-warning rounded-2xl px-3 py-1 font-medium';
      case 'ready':
        return 'bg-success text-accent-success rounded-2xl px-3 py-1 font-medium';
      case 'served':
        return 'bg-bg-info text-accent-info rounded-2xl px-3 py-1 font-medium';
      case 'cancelled':
        return 'bg-bg-error text-accent-error rounded-2xl px-3 py-1 font-medium';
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
}

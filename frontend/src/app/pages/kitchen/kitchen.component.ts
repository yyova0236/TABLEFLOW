import { Component, OnInit, OnDestroy } from '@angular/core';
import { OrdersService, OrderData, OrderDataToUse } from '../../services/orders.service';
import { interval, Subject } from 'rxjs';
import { startWith, switchMap, takeUntil } from 'rxjs/operators';
import { getTimeElapsed, isOvertime, formatTime } from '@/app/shared/utils/timer.utils';

interface KitchenOrder {
  id: string;
  quantity: number;
  dishName: string;
  tableName: string;
  orderedAt: string;
  preparationTime: number;
}

@Component({
  selector: 'app-kitchen',
  standalone: false,
  templateUrl: './kitchen.component.html',
  styleUrl: './kitchen.component.css'
})
export class KitchenComponent implements OnInit, OnDestroy {
  
  // Translations
  t = {
    loading: 'KITCHEN.LOADING',
    tableHeader: 'MANAGER.TABLE_HEADER',
    quantityHeader: 'MANAGER.QUANTITY_HEADER',
    dishHeader: 'MANAGER.DISH_HEADER',
    orderedAtHeader: 'MANAGER.ORDERED_AT_HEADER',
    timeLeftHeader: 'MANAGER.TIME_LEFT_HEADER',
    noOrders: 'MANAGER.NO_ORDERS',
  }

  orders: KitchenOrder[] = [];
  isLoading = true;
  currentTime = Date.now();
  private destroy$ = new Subject<void>();

  constructor(private ordersService: OrdersService) {}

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
      switchMap(() => this.ordersService.getOrdersForKitchen()),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (response) => {
        this.orders = response.orders.map(order => ({
          id: order.id,
          quantity: order.quantity,
          dishName: order.dishName,
          tableName: order.tableName ?? '-',
          orderedAt: order.orderedAt ?? new Date().toISOString(),
          preparationTime: order.preparationTime ?? 0
        }));
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load orders:', err);
        this.isLoading = false;
      }
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // use shared utility functions
  getTimeElapsed(orderedAt: string, prepTimeMinutes: number): string {
    return getTimeElapsed(new Date(orderedAt).getTime(), this.currentTime, prepTimeMinutes);
  }

  isOvertime(orderedAt: string, prepTimeMinutes: number): boolean {
    return isOvertime(new Date(orderedAt).getTime(), this.currentTime, prepTimeMinutes);
  }

  formatTime(timestamp: string): string {
    return formatTime(new Date(timestamp).getTime());
  }
}

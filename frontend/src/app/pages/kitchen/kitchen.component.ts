import { Component, OnInit } from '@angular/core';
import { OrdersService, OrderData, OrderDataToUse } from '../../services/orders.service';

@Component({
  selector: 'app-kitchen',
  standalone: false,
  templateUrl: './kitchen.component.html',
  styleUrl: './kitchen.component.css'
})
export class KitchenComponent implements OnInit {
  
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

  orders: OrderDataToUse[] = [];
  isLoading = true;

  constructor(private ordersService: OrdersService) {}

  ngOnInit() {
    this.start();
  }


  // Polling for real-time Order retrieval  Currently: 3 Seconds
  start() {
    const intervalId = setInterval(async () => {
      this.ordersService.getOrdersForKitchen().subscribe({
        next: (response) => {
          this.orders = response.orders.map(order => ({
            id: order.id,
            quantity: order.quantity,
            dishName: order.dishName,
            tableName: order.tableName,
            orderedAt: order.orderedAt,
            remainingMinutes: this.calcRemainingMinutes(order.orderedAt ?? new Date().toISOString(), order.preparationTime ?? 0)
          }));

          console.log("orders: ", this.orders);
          // Statuses removed: show all orders

          console.log("orders: ", this.orders);

          this.isLoading = false;
        },
        error: (err) => {
          console.error('Failed to load orders:', err);
          this.isLoading = false;
        }
      });
    }, 3000);
  }

  calcRemainingMinutes(orderedAt: string, preparationTime: number): number {
    const now = new Date();
    const ordered = new Date(orderedAt);

    const passedMinutes = Math.floor(
      (now.getTime() - ordered.getTime()) / 60000
    );

    return preparationTime - passedMinutes;
  }

  

  // get time display for remaining minutes
  getTimeDisplay(remainingMinutes: number): string {
    if (remainingMinutes > 0) {
      return remainingMinutes + ' min';
    } else {
      return '+ ' + (remainingMinutes * -1) + ' min';
    }
  }
}

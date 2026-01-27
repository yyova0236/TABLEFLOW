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
    orders: 'KITCHEN.ORDERS',
    loading: 'KITCHEN.LOADING'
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
      this.ordersService.getOrders().subscribe({
        next: (response) => {
          this.orders = response.orders.map(order => ({
            id: order.id,
            quantity: order.quantity,
            status: order.status,
            dishName: order.dishName,
            tableName: order.tableName,
            orderedAt: order.orderedAt,
            remainingMinutes: this.calcRemainingMinutes(order.orderedAt ?? new Date().toISOString(), order.preparationTime ?? 0)
          }));

          console.log("orders: ", this.orders);
          // Filter out non-relevant Orders
          this.orders = this.orders.filter(order => {
            return order.status == "preparing" || order.status == "ready";
          })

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
}

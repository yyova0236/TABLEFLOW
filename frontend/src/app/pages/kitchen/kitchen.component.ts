import { Component, OnInit } from '@angular/core';
import { OrdersService, OrderData, UpdateStatusRequest, UpdateStatusResponse } from '../../services/orders.service';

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

  orders: OrderData[] = [];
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
            table: order.tableName,
            orderedAt: order.orderedAt,
            remainingMinutes: this.calcRemainingMinutes(order.orderedAt, order.preparationTime)
          }));


          // Filter out non-relevant Orders
          this.orders = this.orders.filter(order => {
            order.status == "preparing" || order.status == "ready";
          })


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


  // Returns name of given orders dish
  getDishName( id : string ) : string {
    this.ordersService.getDishNameService(id).subscribe({
      next: (response) => {
        return response.name;
      },
      error: (err) => {
        console.error('Failed to update order status:', err);
      }
    });
  }
}

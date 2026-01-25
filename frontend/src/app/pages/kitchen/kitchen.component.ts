import { Component, OnInit } from '@angular/core';
import { OrdersService, OrderDataUsed } from '../../services/orders.service';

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

  orders: OrderDataUsed[] = [];
  isLoading = true;

  constructor(private ordersService: OrdersService) {}

  ngOnInit() {
    this.start();
  }


  // Polling for real-time Order retrieval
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

          this.isLoading = false;
        },
        error: (err) => {
          console.error('Failed to load orders:', err);
          this.isLoading = false;
        }
      });
    }, 10000);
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
        console.log('Failed to load order dish name', err);
      }
    })

    return "Dish Name Could Not Be Loaded";
  }

  getOrderTable( id : string ) : string {
    this.ordersService.getOrderTableService(id).subscribe({
      next: (response) => {
        return response.table;
      },
      error: (err) => {
        console.log('Failed to load order table', err);
      }
    })

    return "Table Could Not Be Loaded";
  }

}

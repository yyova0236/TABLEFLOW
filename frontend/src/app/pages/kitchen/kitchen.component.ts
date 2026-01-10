import { Component, OnInit } from '@angular/core';
import { OrdersService, OrderData, OrderDataUsed } from '../../services/orders.service';

@Component({
  selector: 'app-kitchen',
  standalone: false,
  templateUrl: './kitchen.component.html',
  styleUrl: './kitchen.component.css'
})
export class KitchenComponent implements OnInit {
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
          this.orders = response.Orders.map(order => ({
            id: order.id,
            quantity: order.quantity,
            status: order.status,
            dishName: this.getDishName(order.id)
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

    return "Dish Name Could Not Load";
  }
}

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
          this.orders = response.Orders.map(order => ({
            id: order.id,
            quantity: order.quantity,
            status: order.status,
            dishName: order.dishName,
            table: order.table,
            orderTime: order.orderTime,
            serveTime: order.serveTime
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


  // Updates status of given order to given status
  updateStatus(order : OrderData, status: string) {
    const newStatus: UpdateStatusRequest = { status: status };
    this.ordersService.updateStatus(order.id, newStatus).subscribe({
      error: (err) => {
        console.error('Failed to update order status:', err);
      }
    });
  }
}

import { Component } from '@angular/core';
import { OrdersService, OrderData } from '../../../services/orders.service';


@Component({
  selector: 'app-manager',
  standalone: false,
  templateUrl: './managerMenu.component.html',
  styleUrl: './managerMenu.component.css'
})
export class ManagerMenuComponent {
  
  // Translations
  t = {
    loading: 'MANAGER.LOADING'
  }

  orders: OrderData[] = [];
  ordersPrep: OrderData[] = [];
  ordersRea: OrderData[] = [];
  ordersServ: OrderData[] = [];
  ordersCan: OrderData[] = [];
  isLoading = true;

  constructor(private ordersService: OrdersService) {}

  ngOnInit() {
    this.start();
  }


  // Polling for real-time Order retrieval
  start() {
    const intervalId = setInterval(async () => {
      this.ordersService.getOrders().subscribe({
        next: (response: any) => {
          this.orders = response.Orders.map((order: any) => ({
            id: order.id,
            quantity: order.quantity,
            status: order.status,
            dishName: order.dishName,
            table: order.table,
            orderTime: order.orderTime,
            serveTime: order.serveTime
          }));

          this.sort();

          this.isLoading = false;
        },
        error: (err: any) => {
          console.error('Failed to load orders:', err);
          this.isLoading = false;
        }
      });
    }, 3000);
  }


  sort() {
    this.orders.forEach(order => {
      switch(order.status) {
        case "preparing":
          this.ordersPrep.push(order);
          break;

        case "ready":
          this.ordersRea.push(order);
          break;
        
        case "served":
          this.ordersServ.push(order);
          break;

        case "cancelled":
          this.ordersCan.push(order);
          break;

        default:
          console.error('Invalid Order status:', order.status);
      }
    });
  }
}

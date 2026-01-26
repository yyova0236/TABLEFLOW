import { Router } from 'express';
import { OrderItemsModel } from '@/db/models/OrderItems';
import { DishModel } from '@/db';
import { BookingModel } from '@/db';
import { TableModel } from '@/db';

const router = Router();

// GET /api/v1/manager/orders
router.get('/orders', async (req, res) => {
  try {
    const orderItems = await OrderItemsModel.find().lean();
    
    const ordersWithDetails = await Promise.all(
      orderItems.map(async (item) => {
        const dish = await DishModel.findById(item.dishId).lean();
        const booking = await BookingModel.findById(item.bookingId).lean();
        const table = booking ? await TableModel.findById(booking.tableId).lean() : null;
        
        return {
          id: item._id.toString(),
          dishName: dish?.name || 'Unknown Dish',
          quantity: item.quantity,
          table: table?.name || 'Unknown Table',
          status: item.status,
          orderTime: item.createdAt ? new Date(item.createdAt).getTime() : Date.now(),
          serveTime: item.updatedAt ? new Date(item.updatedAt).getTime() : Date.now(),
          prepTimeMinutes: dish?.prepTimeMinutes || 0
        };
      })
    );
    
    res.json({ orders: ordersWithDetails });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

export default router;
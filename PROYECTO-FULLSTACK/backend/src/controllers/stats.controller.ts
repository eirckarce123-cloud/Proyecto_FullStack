import { Request, Response } from 'express';
import { User } from '../models/User';
import { Product } from '../models/Product';
import { Order } from '../models/Order';

export const getStats = async (_req: Request, res: Response) => {
  const [users, products, orders, revenueAgg, byStatus] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([{ $match: { status: { $ne: 'cancelado' } } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
    Order.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
  ]);
  res.json({
    users,
    products,
    orders,
    revenue: revenueAgg[0]?.total || 0,
    ordersByStatus: byStatus.map((s) => ({ status: s._id, count: s.count })),
  });
};

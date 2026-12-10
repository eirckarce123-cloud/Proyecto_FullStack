import { Response } from 'express';
import { z } from 'zod';
import { Order, ORDER_STATUSES } from '../models/Order';
import { Product } from '../models/Product';
import { AuthRequest } from '../middleware/auth';

export const createOrderSchema = z.object({
  items: z
    .array(z.object({ productId: z.string().length(24), quantity: z.number().int().min(1) }))
    .min(1, 'El pedido no tiene productos'),
});

export const statusSchema = z.object({ status: z.enum(ORDER_STATUSES) });

// El cliente solo envía IDs y cantidades. El precio se toma de la BD (nunca confiar en el frontend)
export const create = async (req: AuthRequest, res: Response) => {
  const { items } = req.body as z.infer<typeof createOrderSchema>;
  const orderItems = [];
  let total = 0;

  for (const it of items) {
    const product = await Product.findById(it.productId);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    if (product.stock < it.quantity) {
      return res.status(400).json({ message: `Stock insuficiente para ${product.name}` });
    }
    orderItems.push({ product: product._id, name: product.name, price: product.price, quantity: it.quantity });
    total += product.price * it.quantity;
  }

  // Todo validado: ahora sí descontamos stock
  for (const it of items) {
    await Product.findByIdAndUpdate(it.productId, { $inc: { stock: -it.quantity } });
  }

  const order = await Order.create({ user: req.user!._id, items: orderItems, total });
  res.status(201).json(order);
};

// Admin ve todos; cliente solo los suyos
export const list = async (req: AuthRequest, res: Response) => {
  const filter = req.user!.role === 'admin' ? {} : { user: req.user!._id };
  const orders = await Order.find(filter).populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
};

export const getOne = async (req: AuthRequest, res: Response) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (!order) return res.status(404).json({ message: 'Pedido no encontrado' });
  const ownerId = (order.user as any)._id.toString();
  if (req.user!.role !== 'admin' && ownerId !== req.user!.id) {
    return res.status(403).json({ message: 'No puedes ver este pedido' });
  }
  res.json(order);
};

export const updateStatus = async (req: AuthRequest, res: Response) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Pedido no encontrado' });
  res.json(order);
};

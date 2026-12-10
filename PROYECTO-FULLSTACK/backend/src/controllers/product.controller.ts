import { Request, Response } from 'express';
import { z } from 'zod';
import { Product } from '../models/Product';

export const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional().default(''),
  price: z.number().min(0),
  stock: z.number().int().min(0),
  category: z.string().min(2),
  imageUrl: z.string().optional().default(''),
});

// GET /api/products?q=laptop&category=Laptops&minPrice=100&maxPrice=2000&page=1&limit=20
export const list = async (req: Request, res: Response) => {
  const { q, category, minPrice, maxPrice } = req.query as Record<string, string>;
  const page = Math.max(parseInt((req.query.page as string) || '1'), 1);
  const limit = Math.min(parseInt((req.query.limit as string) || '50'), 100);

  const filter: any = {};
  if (q) filter.name = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const [items, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Product.countDocuments(filter),
  ]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
};

export const getOne = async (req: Request, res: Response) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
  res.json(product);
};

export const create = async (req: Request, res: Response) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

export const update = async (req: Request, res: Response) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
  res.json(product);
};

export const remove = async (req: Request, res: Response) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
  res.json({ message: 'Producto eliminado' });
};

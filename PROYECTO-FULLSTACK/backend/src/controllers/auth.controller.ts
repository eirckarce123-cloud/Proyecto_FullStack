import { Response } from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { User } from '../models/User';
import { AuthRequest } from '../middleware/auth';

export const registerSchema = z.object({
  name: z.string().min(2, 'Nombre muy corto'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const signToken = (id: string) => jwt.sign({ id }, process.env.JWT_SECRET!, { expiresIn: '7d' });

const publicUser = (u: any) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

// Registro público: SIEMPRE crea clientes (el rol admin lo da el seed, nunca el body)
export const register = async (req: AuthRequest, res: Response) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Ese email ya está registrado' });
  const user = await User.create({ name, email, password, role: 'client' });
  res.status(201).json({ token: signToken(user.id), user: publicUser(user) });
};

export const login = async (req: AuthRequest, res: Response) => {
  const { email, password } = req.body;
  // password tiene select:false, así que hay que pedirlo explícitamente
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Credenciales incorrectas' });
  }
  res.json({ token: signToken(user.id), user: publicUser(user) });
};

export const me = async (req: AuthRequest, res: Response) => {
  res.json({ user: publicUser(req.user) });
};

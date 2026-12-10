import { Request, Response, NextFunction, RequestHandler } from 'express';
import { ZodSchema, ZodError } from 'zod';

// Express 4 no captura errores de funciones async: este envoltorio los manda al errorHandler
export const asyncHandler =
  (fn: (req: any, res: Response, next: NextFunction) => Promise<any>): RequestHandler =>
  (req, res, next) => {
    fn(req, res, next).catch(next);
  };

// Validación de body con Zod
export const validate =
  (schema: ZodSchema): RequestHandler =>
  (req, _res, next) => {
    req.body = schema.parse(req.body); // si falla lanza ZodError -> errorHandler
    next();
  };

export const notFound = (_req: Request, res: Response) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
};

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Datos inválidos',
      errors: err.errors.map((e) => `${e.path.join('.')}: ${e.message}`),
    });
  }
  if (err.code === 11000) return res.status(409).json({ message: 'El registro ya existe' });
  if (err.name === 'CastError') return res.status(400).json({ message: 'ID inválido' });
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Error interno del servidor' });
};

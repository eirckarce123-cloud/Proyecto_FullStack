import { Schema, model, Document, Types } from 'mongoose';

export const ORDER_STATUSES = ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'] as const;

export interface IOrder extends Document {
  user: Types.ObjectId;
  items: { product: Types.ObjectId; name: string; price: number; quantity: number }[];
  total: number;
  status: (typeof ORDER_STATUSES)[number];
}

const orderSchema = new Schema<IOrder>(
  {
    // Relación: cada pedido referencia a un usuario y cada ítem a un producto
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        name: String, // copia del nombre/precio al momento de comprar
        price: Number,
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    total: { type: Number, required: true },
    status: { type: String, enum: ORDER_STATUSES, default: 'pendiente' },
  },
  { timestamps: true }
);

export const Order = model<IOrder>('Order', orderSchema);

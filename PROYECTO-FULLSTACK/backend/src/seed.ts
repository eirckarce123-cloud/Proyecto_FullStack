import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db';
import { User } from './models/User';
import { Product } from './models/Product';

// Ejecutar una vez: npm run seed  (crea el admin y productos de ejemplo)
async function run() {
  await connectDB();

  const email = process.env.ADMIN_EMAIL || 'admin@tienda.com';
  if (!(await User.findOne({ email }))) {
    await User.create({ name: 'Administrador', email, password: process.env.ADMIN_PASSWORD || 'Admin123!', role: 'admin' });
    console.log('Admin creado:', email);
  }

  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany([
      { name: 'Laptop Pro 15"', description: '16GB RAM, 512GB SSD', price: 3200, stock: 10, category: 'Laptops' },
      { name: 'Mouse inalámbrico', description: 'Ergonómico, 2.4GHz', price: 60, stock: 50, category: 'Accesorios' },
      { name: 'Teclado mecánico', description: 'Switch rojo, RGB', price: 180, stock: 25, category: 'Accesorios' },
      { name: 'Monitor 27" 144Hz', description: 'IPS, Full HD', price: 850, stock: 15, category: 'Monitores' },
      { name: 'Audífonos Bluetooth', description: 'Cancelación de ruido', price: 320, stock: 30, category: 'Audio' },
      { name: 'Smartphone X', description: '128GB, cámara 50MP', price: 1500, stock: 20, category: 'Celulares' },
    ]);
    console.log('Productos de ejemplo creados');
  }

  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

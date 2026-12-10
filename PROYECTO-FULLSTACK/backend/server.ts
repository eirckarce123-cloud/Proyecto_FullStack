import 'dotenv/config';
import app from './src/app';
import { connectDB } from './src/config/db';

const PORT = process.env.PORT || 4000;

connectDB()
  .then(() => app.listen(PORT, () => console.log(`API en puerto ${PORT}`)))
  .catch((err) => {
    console.error('Error al conectar con MongoDB:', err.message);
    process.exit(1);
  });

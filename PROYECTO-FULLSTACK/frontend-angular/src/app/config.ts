import { isDevMode } from '@angular/core';

// En desarrollo (ng serve) usa el backend local; en producción (ng build) la URL desplegada.
// CAMBIA la URL de producción por la de tu backend en Render/Railway.
export const API_URL = isDevMode()
  ? 'http://localhost:4000/api'
  : 'https://TU-BACKEND.onrender.com/api';

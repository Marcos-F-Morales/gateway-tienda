import dotenv from "dotenv";
dotenv.config();

export const {
  PORT,
  FRONTEND_URL,
  USUARIO_SERVICE,
  PRODUCTO_SERVICE,
  FAVORITES_SERVICE,
  SECRET_JWT_KEY
} = process.env;

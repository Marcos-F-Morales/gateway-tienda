// src/middleware/auth.js
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();
const SECRET_JWT_KEY = process.env.SECRET_JWT_KEY;

// Middleware para verificar el token JWT
export const verifyToken = (req, res, next) => {
  try {
    // Verifica si el token viene en cookies o en encabezado Authorization
    let token = req.cookies?.access_token;

    if (!token && req.headers.authorization) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(403).json({ message: "No autorizado, token no encontrado." });
    }

    const decoded = jwt.verify(token, SECRET_JWT_KEY);
    req.user = decoded;

    next();
  } catch (err) {
    console.error("Error al verificar el token:", err.message);
    return res.status(401).json({ message: "Token inválido o expirado." });
  }
};

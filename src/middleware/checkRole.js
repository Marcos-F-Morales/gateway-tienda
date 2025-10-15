// src/middleware/checkRole.js
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const SECRET_JWT_KEY = process.env.SECRET_JWT_KEY;

// Middleware que verifica si el usuario tiene un rol con permisos específicos
export const checkPermisosDesdeRoles = (rolesPermitidos = []) => {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader) {
        return res.status(401).json({ message: "No se proporcionó un token" });
      }

      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, SECRET_JWT_KEY);

      // decoded debe tener info de roles (asumimos que viene del login)
      if (!decoded.roles || decoded.roles.length === 0) {
        return res.status(403).json({ message: "No tiene roles asignados" });
      }

      // Verificar si el usuario tiene alguno de los roles permitidos
      const tienePermiso = decoded.roles.some((rol) =>
        rolesPermitidos.includes(rol)
      );

      if (!tienePermiso) {
        return res
          .status(403)
          .json({ message: "No tiene permisos para acceder a esta ruta" });
      }

      req.user = decoded;
      next();
    } catch (error) {
      return res
        .status(401)
        .json({ message: "Token inválido o expirado", error: error.message });
    }
  };
};

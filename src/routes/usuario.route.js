import express from "express";
import axios from "axios";
import { USUARIO_SERVICE } from "../config/config.js";
import { verifyToken } from "../middleware/auth.js";
import { checkPermisosDesdeRoles } from "../middleware/checkRole.js";

const router = express.Router();

// Registro
router.post("/registro", async (req, res) => {
  try {
    const response = await axios.post(`${USUARIO_SERVICE}/usuarios/registro`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error al registrar usuario", error: error.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const response = await axios.post(`${USUARIO_SERVICE}/usuarios/login`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(401).json({ message: "Error al iniciar sesión", error: error.message });
  }
});

// Listar usuarios
router.get("/", verifyToken, checkPermisosDesdeRoles(["ADMIN"]), async (req, res) => {
  try {
    const response = await axios.get(`${USUARIO_SERVICE}/usuarios`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener usuarios", error: error.message });
  }
});

export default router;

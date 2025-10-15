import express from "express";
import axios from "axios";
import { FAVORITES_SERVICE } from "../config/config.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Obtener favoritos por usuario
router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const response = await axios.get(`${FAVORITES_SERVICE}/favorites/${userId}`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener favoritos", error: error.message });
  }
});

// Agregar a favoritos
router.post("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const response = await axios.post(`${FAVORITES_SERVICE}/favorites`, { ...req.body, userId });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error al agregar favorito", error: error.message });
  }
});

export default router;

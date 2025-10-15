import express from "express";
import axios from "axios";
import { FAVORITES_SERVICE } from "../config/config.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Ver carrito
router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const response = await axios.get(`${FAVORITES_SERVICE}/shoppingbag/${userId}`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener carrito", error: error.message });
  }
});

// Agregar al carrito
router.post("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const response = await axios.post(`${FAVORITES_SERVICE}/shoppingbag`, { ...req.body, userId });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error al agregar al carrito", error: error.message });
  }
});

export default router;

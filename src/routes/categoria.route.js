import express from "express";
import axios from "axios";
import { PRODUCTO_SERVICE } from "../config/config.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const response = await axios.get(`${PRODUCTO_SERVICE}/categorias`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener categorías", error: error.message });
  }
});

export default router;

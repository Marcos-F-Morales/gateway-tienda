import express from "express";
import axios from "axios";
import { USUARIO_SERVICE } from "../config/config.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const response = await axios.get(`${USUARIO_SERVICE}/roles`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener roles", error: error.message });
  }
});

export default router;

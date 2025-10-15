// src/routes/stripe.route.js
import express from "express";
import axios from "axios";

const router = express.Router();

// Crear sesión de pago
router.post("/checkout", async (req, res) => {
  try {
    const { userId, from = "cart" } = req.body;

    // Microservicios
    const FAVORITES_SERVICE = process.env.FAVORITES_SERVICE || "http://localhost:4000";
    const STRIPE_SERVICE = process.env.STRIPE_SERVICE || "http://localhost:8090";

    // Obtener los ítems desde favorites-shoppingbag-service
    const endpoint =
      from === "favorites"
        ? `${FAVORITES_SERVICE}/api/favorites/${userId}`
        : `${FAVORITES_SERVICE}/api/shoppingbag/${userId}`;

    const response = await axios.get(endpoint);
    const items = response.data?.items || [];

    if (!items.length) {
      return res.status(400).json({ error: "No hay productos para pagar." });
    }

    // Crear sesión de pago en Stripe Service
    const checkout = await axios.post(`${STRIPE_SERVICE}/api/stripe/create-checkout-session`, {
      items,
      customerId: userId,
    });

    return res.json(checkout.data);
  } catch (error) {
    console.error("Error creando sesión de pago:", error);
    return res.status(500).json({ error: "Error creando sesión de pago." });
  }
});

export default router;

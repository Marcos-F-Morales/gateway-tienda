// index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { PORT, FRONTEND_URL } from "./src/config/config.js";

// Rutas importadas
import UsuarioRoute from "./src/routes/usuario.route.js";
import RolRoute from "./src/routes/rol.route.js";
import PermisoRoute from "./src/routes/permiso.route.js";
import ProductoRoute from "./src/routes/producto.route.js";
import MarcaRoute from "./src/routes/marca.route.js";
import CategoriaRoute from "./src/routes/categoria.route.js";
import ColorRoute from "./src/routes/color.route.js";
import TallaRoute from "./src/routes/talla.route.js";
import FavoritesRoute from "./src/routes/favorites.route.js";
import ShoppingBagRoute from "./src/routes/shoppingBag.route.js";
import StripeRoute from "./src/routes/stripe.route.js";

dotenv.config();
const app = express();

// ✅ Middleware
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true, // permite cookies y cabeceras personalizadas
  })
);
app.use(express.json());
app.use(cookieParser());

// ✅ Rutas agrupadas por microservicio
// 🔐 LoginTienda-main → usuarios, roles, permisos
app.use("/LoginTienda-main/usuarios", UsuarioRoute);
app.use("/LoginTienda-main/roles", RolRoute);
app.use("/LoginTienda-main/permisos", PermisoRoute);

// 🛍️ ProductoApp-master → productos, marcas, categorías, colores, tallas
app.use("/ProductoApp-master/productos", ProductoRoute);
app.use("/ProductoApp-master/marcas", MarcaRoute);
app.use("/ProductoApp-master/categorias", CategoriaRoute);
app.use("/ProductoApp-master/colores", ColorRoute);
app.use("/ProductoApp-master/tallas", TallaRoute);

// ❤️ favorites-shoppingbag-servicio → favoritos y carrito
app.use("/favorites-shoppingbag-servicio/favorites", FavoritesRoute);
app.use("/favorites-shoppingbag-servicio/shoppingbag", ShoppingBagRoute);

// 💳 Stripe → pagos y checkout
app.use("/stripe", StripeRoute);

// ✅ Ruta base para probar el estado del Gateway
app.get("/", (req, res) => {
  res.json({
    message: "🚀 Gateway Tienda operativo y escuchando peticiones",
    servicios: [
      "LoginTienda-main",
      "ProductoApp-master",
      "favorites-shoppingbag-servicio",
      "stripe-service-main",
    ],
  });
});

// 🖥️ Servidor
app.listen(PORT, () => {
  console.log(`🚀 Gateway Tienda corriendo en el puerto ${PORT}`);
});

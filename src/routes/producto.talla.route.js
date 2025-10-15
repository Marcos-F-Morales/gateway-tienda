const express = require("express");
const axios = require("axios");
const { PRODUCTO_SERVICE } = require("../config/config.js");
const verifyToken = require("../middleware/auth.js");
const { checkPermisosDesdeRoles } = require("../middleware/checkRole.js");

class ProductoTallaRoute {
  constructor(app) {
    this.router = express.Router();
    this.registerRoutes();
    app.use("/api-gateway/producto-talla", this.router);
  }

  registerRoutes() {
    this.router.get("/", verifyToken, checkPermisosDesdeRoles(["ver_tallas_productos"]), async (req, res) => {
      try {
        const response = await axios.get(`${PRODUCTO_SERVICE}/producto-service/producto-talla`, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con producto-service" });
      }
    });

    this.router.post("/", verifyToken, checkPermisosDesdeRoles(["crear_talla_producto"]), async (req, res) => {
      try {
        const response = await axios.post(`${PRODUCTO_SERVICE}/producto-service/producto-talla`, req.body, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con producto-service" });
      }
    });

    this.router.get("/:id", verifyToken, checkPermisosDesdeRoles(["ver_tallas_productos"]), async (req, res) => {
      try {
        const response = await axios.get(`${PRODUCTO_SERVICE}/producto-service/producto-talla/${req.params.id}`, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con producto-service" });
      }
    });

    this.router.put("/:id", verifyToken, checkPermisosDesdeRoles(["actualizar_talla_producto"]), async (req, res) => {
      try {
        const response = await axios.put(`${PRODUCTO_SERVICE}/producto-service/producto-talla/${req.params.id}`, req.body, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con producto-service" });
      }
    });

    this.router.delete("/:id", verifyToken, checkPermisosDesdeRoles(["eliminar_talla_producto"]), async (req, res) => {
      try {
        const response = await axios.delete(`${PRODUCTO_SERVICE}/producto-service/producto-talla/${req.params.id}`, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con producto-service" });
      }
    });
  }
}

module.exports = ProductoTallaRoute;

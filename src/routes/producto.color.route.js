const express = require("express");
const axios = require("axios");
const FormData = require("form-data");
const multer = require("multer");
const { PRODUCTO_SERVICE } = require("../config/config.js");
const verifyToken = require("../middleware/auth.js");
const { checkPermisosDesdeRoles } = require("../middleware/checkRole.js");

const uploadMem = multer({ storage: multer.memoryStorage() });

class ProductoColorRoute {
  constructor(app) {
    this.router = express.Router();
    this.registerRoutes();
    app.use("/api-gateway/producto-color", this.router);
  }

  registerRoutes() {
    // Crear producto-color (multipart)
    this.router.post(
      "/",
      verifyToken,
      checkPermisosDesdeRoles(["crear_producto_color"]),
      uploadMem.single("imagen"),
      async (req, res) => {
        try {
          const form = new FormData();
          Object.entries(req.body || {}).forEach(([k, v]) => form.append(k, v));
          if (req.file) {
            form.append("imagen", req.file.buffer, {
              filename: req.file.originalname || "imagen.jpg",
              contentType: req.file.mimetype || "application/octet-stream",
            });
          }

          const response = await axios.post(`${PRODUCTO_SERVICE}/producto-service/producto-color`, form, {
            headers: {
              ...form.getHeaders(),
              Cookie: req.headers.cookie || "",
            },
            withCredentials: true,
          });

          res.status(response.status).send(response.data);
        } catch (err) {
          if (err.response) return res.status(err.response.status).send(err.response.data);
          res.status(500).send({ message: "Error al comunicarse con producto-service" });
        }
      }
    );

    // Get all producto-color
    this.router.get("/", verifyToken, checkPermisosDesdeRoles(["ver_producto_color"]), async (req, res) => {
      try {
        const response = await axios.get(`${PRODUCTO_SERVICE}/producto-service/producto-color`, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con producto-service" });
      }
    });

    // Get by id
    this.router.get("/:id", verifyToken, checkPermisosDesdeRoles(["ver_producto_color"]), async (req, res) => {
      try {
        const response = await axios.get(`${PRODUCTO_SERVICE}/producto-service/producto-color/${req.params.id}`, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con producto-service" });
      }
    });

    // Update producto-color (multipart)
    this.router.put("/:id", verifyToken, checkPermisosDesdeRoles(["actualizar_producto_color"]), uploadMem.single("imagen"), async (req, res) => {
      try {
        const form = new FormData();
        Object.entries(req.body || {}).forEach(([k, v]) => { if (v !== undefined && v !== null) form.append(k, v); });
        if (req.file) {
          form.append("imagen", req.file.buffer, {
            filename: req.file.originalname || "imagen.jpg",
            contentType: req.file.mimetype || "application/octet-stream",
          });
        }

        const response = await axios.put(`${PRODUCTO_SERVICE}/producto-service/producto-color/${req.params.id}`, form, {
          headers: {
            ...form.getHeaders(),
            Cookie: req.headers.cookie || "",
          },
          withCredentials: true,
        });

        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con producto-service" });
      }
    });

    this.router.delete("/:id", verifyToken, checkPermisosDesdeRoles(["eliminar_producto_color"]), async (req, res) => {
      try {
        const response = await axios.delete(`${PRODUCTO_SERVICE}/producto-service/producto-color/${req.params.id}`, {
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

module.exports = ProductoColorRoute;

const express = require("express");
const axios = require("axios");
const { USUARIO_SERVICE } = require("../config/config.js");
const verifyToken = require("../middleware/auth.js");
const { checkPermisosDesdeRoles } = require("../middleware/checkRole.js");

class UsuarioRolRoutes {
  constructor(app) {
    this.router = express.Router();
    this.registerRoutes();
    app.use("/api-gateway/usuario-rol", this.router);
  }

  registerRoutes() {
    this.router.post("/", verifyToken, checkPermisosDesdeRoles(["asignar_roles"]), async (req, res) => {
      try {
        const response = await axios.post(`${USUARIO_SERVICE}/auth-service/usuario-rol`, req.body, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con auth-service" });
      }
    });

    this.router.get("/", verifyToken, checkPermisosDesdeRoles(["ver_roles", "ver_permisos"]), async (req, res) => {
      try {
        const response = await axios.get(`${USUARIO_SERVICE}/auth-service/usuario-rol`, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con auth-service" });
      }
    });

    this.router.get("/:usuarioId/:rolId", verifyToken, checkPermisosDesdeRoles(["ver_rol", "ver_usuario"]), async (req, res) => {
      try {
        const response = await axios.get(`${USUARIO_SERVICE}/auth-service/usuario-rol/${req.params.usuarioId}/${req.params.rolId}`, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con auth-service" });
      }
    });

    this.router.delete("/:usuarioId/:rolId", verifyToken, checkPermisosDesdeRoles(["eliminar_rol", "eliminar_usuario"]), async (req, res) => {
      try {
        const response = await axios.delete(`${USUARIO_SERVICE}/auth-service/usuario-rol/${req.params.usuarioId}/${req.params.rolId}`, {
          withCredentials: true,
          headers: { Cookie: req.headers.cookie || "" },
        });
        res.status(response.status).send(response.data);
      } catch (err) {
        if (err.response) return res.status(err.response.status).send(err.response.data);
        res.status(500).send({ message: "Error al comunicarse con auth-service" });
      }
    });
  }
}

module.exports = UsuarioRolRoutes;


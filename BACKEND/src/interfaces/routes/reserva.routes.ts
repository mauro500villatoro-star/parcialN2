import { Router } from "express";
import {
  crearReserva,
  cancelarReserva,
  devolverLibro,
  getReservas
} from "../controllers/reserva.controller";

const router = Router();

// ✔ PRIMERO defines router, luego las rutas
router.get("/reservas", getReservas);
router.post("/reservas", crearReserva);
router.put("/reservas/cancelar/:id", cancelarReserva);
router.put("/reservas/devolver/:id", devolverLibro);

export default router;
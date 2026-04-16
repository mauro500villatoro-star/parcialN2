import { Router } from "express";
import {
  getLibros,
  getDisponibles,
  getNoDisponibles,
  createLibro
} from "../controllers/libro.controller";

const router = Router();

router.get("/libros", getLibros);
router.get("/libros/disponibles", getDisponibles);
router.get("/libros/no-disponibles", getNoDisponibles);
router.post("/libros", createLibro);

export default router;
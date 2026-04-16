import { Router } from "express";
import { UsuarioRepository } from "../../infrastructure/repositories/usuario.repository";

const router = Router();
const repo = new UsuarioRepository();

router.get("/usuarios", async (req, res) => {
  res.json(await repo.getAll());
});

router.post("/usuarios", async (req, res) => {
  await repo.create(req.body.nombre);
  res.json({ success: true });
});

export default router;
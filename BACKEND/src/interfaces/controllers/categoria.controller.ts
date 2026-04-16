import { Request, Response } from "express";
import { CategoriaUseCase } from "../../application/use-cases/categoria.usecase";

const useCase = new CategoriaUseCase();

export const getCategorias = async (req: Request, res: Response) => {
  res.json(await useCase.getCategorias());
};

export const createCategoria = async (req: Request, res: Response) => {
  await useCase.createCategoria(req.body.nombre);
  res.json({ success: true });
};
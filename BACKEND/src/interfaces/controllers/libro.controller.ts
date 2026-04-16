import { Request, Response } from "express";
import { LibroUseCase } from "../../application/use-cases/libro.usecase";

const useCase = new LibroUseCase();

export const getLibros = async (req: Request, res: Response) => {
  res.json(await useCase.getLibros());
};

export const getDisponibles = async (req: Request, res: Response) => {
  res.json(await useCase.getDisponibles());
};

export const getNoDisponibles = async (req, res) => {
  res.json(await useCase.getNoDisponibles());
};

export const createLibro = async (req: Request, res: Response) => {
  const { titulo, categoria_id } = req.body;
  await useCase.createLibro(titulo, categoria_id);
  res.json({ success: true });
};
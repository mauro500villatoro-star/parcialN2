import { Request, Response } from "express";
import { ReservaUseCase } from "../../application/use-cases/reserva.usecase";

const useCase = new ReservaUseCase();

export const crearReserva = async (req: Request, res: Response) => {
  const { usuario_id, libro_id } = req.body;
  await useCase.crearReserva(usuario_id, libro_id);
  res.json({ success: true });
};

export const cancelarReserva = async (req: Request, res: Response) => {
  await useCase.cancelarReserva(Number(req.params.id));
  res.json({ success: true });
};

export const getReservas = async (req: Request, res: Response) => {
  res.json(await useCase.getReservas());
};

export const devolverLibro = async (req: Request, res: Response) => {
  await useCase.devolverLibro(Number(req.params.id));
  res.json({ success: true });


};

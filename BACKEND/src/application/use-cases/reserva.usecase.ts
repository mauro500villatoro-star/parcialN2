import { ReservaRepository } from "../../infrastructure/repositories/reserva.repository";

export class ReservaUseCase {

  private repo: ReservaRepository;

  constructor() {
    this.repo = new ReservaRepository();
  }

  crearReserva(usuario_id: number, libro_id: number) {
    return this.repo.crear(usuario_id, libro_id);
  }

  cancelarReserva(id: number) {
    return this.repo.cancelar(id);
  }

  devolverLibro(id: number) {
    return this.repo.devolver(id);
  }

  
  getReservas() {
    return this.repo.getAll();
  }
}
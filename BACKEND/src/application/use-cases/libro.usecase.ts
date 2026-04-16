import { LibroRepository } from "../../infrastructure/repositories/libro.repository";

export class LibroUseCase {

  private repo = new LibroRepository();

  getLibros() {
    return this.repo.getAll();
  }

  getDisponibles() {
    return this.repo.getDisponibles();
  }

  getNoDisponibles() {
    return this.repo.getNoDisponibles();
    }

  createLibro(titulo: string, categoria_id: number) {
    return this.repo.create(titulo, categoria_id);
  }
}
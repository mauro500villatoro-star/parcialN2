import { CategoriaRepository } from "../../infrastructure/repositories/categoria.repository";

export class CategoriaUseCase {
  private repo = new CategoriaRepository();

  getCategorias() {
    return this.repo.getAll();
  }

  createCategoria(nombre: string) {
    return this.repo.create(nombre);
  }
}
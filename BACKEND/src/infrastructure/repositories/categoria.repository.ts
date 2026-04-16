import { getConnection } from "../../database";

export class CategoriaRepository {

  async getAll() {
    const pool = await getConnection();
    return (await pool.request().query("SELECT * FROM categorias")).recordset;
  }

  async create(nombre: string) {
    const pool = await getConnection();
    await pool.request().input("nombre", nombre)
      .query("INSERT INTO categorias (nombre) VALUES (@nombre)");
  }
}
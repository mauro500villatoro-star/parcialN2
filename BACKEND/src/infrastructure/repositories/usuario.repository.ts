import { getConnection } from "../../database";

export class UsuarioRepository {

  async getAll() {
    const pool = await getConnection();
    return (await pool.request().query("SELECT * FROM usuarios")).recordset;
  }

  async create(nombre: string) {
    const pool = await getConnection();
    await pool.request()
      .input("nombre", nombre)
      .query("INSERT INTO usuarios (nombre) VALUES (@nombre)");
  }
}
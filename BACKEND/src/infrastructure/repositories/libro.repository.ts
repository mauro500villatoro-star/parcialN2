import { getConnection } from "../../database";

export class LibroRepository {

  async getAll() {
    const pool = await getConnection();
    return (await pool.request().query("SELECT * FROM libros")).recordset;
  }

  async getDisponibles() {
    const pool = await getConnection();
    return (await pool.request().query(`
      SELECT * FROM libros l
      WHERE NOT EXISTS (
        SELECT 1 FROM reservas r
        WHERE r.libro_id = l.id AND r.estado = 'activo'
      )
    `)).recordset;
  }

  async create(titulo: string, categoria_id: number) {
    const pool = await getConnection();
    await pool.request()
      .input("titulo", titulo)
      .input("categoria_id", categoria_id)
      .query("INSERT INTO libros (titulo, categoria_id) VALUES (@titulo, @categoria_id)");
  }

  async getNoDisponibles() {
    const pool = await getConnection();

    const result = await pool.request().query(`
        SELECT DISTINCT l.*
        FROM libros l
        JOIN reservas r ON r.libro_id = l.id
        WHERE r.estado = 'activo'
    `);

    return result.recordset;
    }

}
import { getConnection } from "../../database";

export class ReservaRepository {

  async crear(usuario_id: number, libro_id: number) {
    const pool = await getConnection();
    await pool.request()
      .input("usuario_id", usuario_id)
      .input("libro_id", libro_id)
      .query(`
        INSERT INTO reservas (usuario_id, libro_id, estado)
        VALUES (@usuario_id, @libro_id, 'activo')
      `);
  }

  async cancelar(id: number) {
    const pool = await getConnection();
    await pool.request()
      .input("id", id)
      .query("UPDATE reservas SET estado='cancelado' WHERE id=@id");
  }

  async devolver(id: number) {
    const pool = await getConnection();
    await pool.request()
      .input("id", id)
      .query("UPDATE reservas SET estado='devuelto' WHERE id=@id");
  }

   async getAll() {
    const pool = await getConnection();

    const result = await pool.request().query(`
        SELECT 
        r.id,
        r.estado,
        r.fecha,
        l.titulo AS libro,
        u.nombre AS usuario
        FROM reservas r
        JOIN libros l ON r.libro_id = l.id
        JOIN usuarios u ON r.usuario_id = u.id
    `);

    return result.recordset;
    }
}
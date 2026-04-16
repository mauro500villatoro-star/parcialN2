import express from "express";
import cors from "cors";
import { PORT } from "./config/env";
import { getConnection } from "./database";

import categoriaRoutes from "./interfaces/routes/categoria.routes";
import libroRoutes from "./interfaces/routes/libro.routes";
import reservaRoutes from "./interfaces/routes/reserva.routes";
import usuarioRoutes from "./interfaces/routes/usuario.routes";


const app = express();
app.use(cors());
app.use(express.json());

// Ruta raíz para pruebas
app.get("/", (req, res) => {
  res.send("Backend funcionando correctamente. Usa /api para las rutas.");
});



app.use("/api", categoriaRoutes);
app.use("/api", libroRoutes);
app.use("/api", reservaRoutes);
app.use("/api", usuarioRoutes);

//  Ruta de prueba para conexión a SQL Server
app.get("/api/test-db", async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query("SELECT GETDATE() AS fecha");
    res.json({ success: true, fecha: result.recordset[0].fecha });
  } catch (err) {
    console.error("Error al conectar con SQL Server:", err);
    res.status(500).json({ success: false, error: "Error al conectar con SQL Server" });
  }
});

// Arrancar servidor
app.listen(PORT, async () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);

  try {
    const pool = await getConnection();
    const result = await pool.request().query("SELECT GETDATE() AS fecha");
    console.log("Conexión OK, fecha en SQL Server:", result.recordset[0].fecha);
  } catch (err) {
    console.error("Error al conectar con SQL Server:", err);
  }
});

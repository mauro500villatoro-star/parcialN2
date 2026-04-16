import sql from "mssql";

const sqlConfig: sql.config = {
  user: "sa",//usuario sql server
  password: "TuPasswordSegura123",//contraseña de SQL Server
  database: "parcial",
  server: "localhost", 
  port: 1433,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

export async function getConnection() {
  try {
    const pool = await sql.connect(sqlConfig);
    console.log("Conectado a SQL Server");
    return pool;
  } catch (err) {
    console.error("Error de conexión:", err);
    throw err;
  }
}

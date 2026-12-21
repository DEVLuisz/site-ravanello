import mysql from "mysql2/promise";

// Conexão com o banco do Portal de Vagas (somente leitura).
// Sem VAGAS_DB_HOST definido, o site segue normal e a seção de vagas não aparece.
let pool = null;

export const getVagasPool = () => {
  if (!process.env.VAGAS_DB_HOST) return null;

  if (!pool) {
    pool = mysql.createPool({
      host: process.env.VAGAS_DB_HOST,
      port: Number(process.env.VAGAS_DB_PORT || 3306),
      database: process.env.VAGAS_DB_NAME || "portal_vagas",
      user: process.env.VAGAS_DB_USER,
      password: process.env.VAGAS_DB_PASS,
      // As datas do banco estão em UTC.
      timezone: "Z",
      // utf8mb4_unicode_ci existe no MySQL 8 local e no MariaDB da Hostinger
      // (a utf8mb4_0900_ai_ci só existe no MySQL 8).
      charset: "utf8mb4_unicode_ci",
      // VAGAS_DB_SSL=true: TLS validando o certificado pelas CAs públicas
      // (necessário quando o host é srv1194.hstgr.io; com localhost, deixar vazio).
      ssl: process.env.VAGAS_DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,
      connectionLimit: 3,
      connectTimeout: 5000,
    });
  }

  return pool;
};

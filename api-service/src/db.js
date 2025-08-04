const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "postgres",
  port: parseInt(process.env.DB_PORT || "5432"),
  user: process.env.DB_USER || "myuser",
  password: process.env.DB_PASS || "postgres",
  database: process.env.DB_NAME || "mydb",
});

module.exports = pool;

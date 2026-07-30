const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "dsa_mentor",
  password: "karthik@27",
  port: 5432,
});

module.exports = pool;
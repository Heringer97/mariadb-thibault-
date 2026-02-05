import * as mariadb from "mariadb";

export const pool = mariadb.createPool({
  host: "127.0.0.1",
  port: 3306,
  user: "nodeuser",
  password: "nodepass",
  database: "clivecampus",
  connectionLimit: 5
});

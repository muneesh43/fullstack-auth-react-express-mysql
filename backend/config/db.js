import mysql from "mysql2";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "@Saimuneesh2003",
  database: "auth_app",
});

import { pool } from "./src/index.js";

try {
  const result = await pool.query(`
    SELECT
      current_database() AS database,
      current_user AS user,
      version() AS version
  `);

  console.log("Database connection successful!");
  console.log(result.rows[0]);
} catch (error) {
  console.error("Database connection failed:", error);
  process.exitCode = 1;
} finally {
  await pool.end();
}

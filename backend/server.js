const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  user: "postgres",
  host: "db",
  database: "ecommerce",
  password: "postgres",
  port: 5432,
});

// Create table
pool.query(`
  CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name TEXT,
    price INT
  )
`);

// Get products
app.get("/products", async (req, res) => {
  const result = await pool.query("SELECT * FROM products");
  res.json(result.rows);
});

// Add product
app.post("/products", async (req, res) => {
  const { name, price } = req.body;
  const result = await pool.query(
    "INSERT INTO products(name, price) VALUES($1, $2) RETURNING *",
    [name, price]
  );
  res.json(result.rows[0]);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

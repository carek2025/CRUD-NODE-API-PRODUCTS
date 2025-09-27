const express = require("express");
const { sequelize } = require("./models"); // importamos db
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = 3000;

// Middleware para JSON
app.use(express.json());
// Servir archivos estáticos desde /public
app.use(express.static("public"));

// Rutas
app.use("/api/products", productRoutes);

// Test DB connection
sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Conectado a la base de datos.");
    return sequelize.sync(); // crea tablas si no existen
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("❌ Error al conectar DB:", err));

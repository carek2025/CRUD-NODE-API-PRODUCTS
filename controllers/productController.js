const db = require("../models");
const Product = db.Product;

// Crear
exports.createProduct = async (req, res) => {
  try {
    const { name, precio, stock, imagen } = req.body;
    if (!name) return res.status(400).json({ error: "Nombre requerido" });

    const producto = await Product.create({ name, precio, stock, imagen });
    res.status(201).json({ message: "Producto creado", producto });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear producto" });
  }
};

// Listar
exports.getAllProducts = async (req, res) => {
  try {
    const productos = await Product.findAll({ order: [["id", "ASC"]] });
    res.json(productos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al listar productos" });
  }
};

// Obtener por id
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Product.findByPk(id);
    if (!producto)
      return res.status(404).json({ error: "Producto no encontrado" });
    res.json(producto);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener producto" });
  }
};

// Actualizar
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, precio, stock, imagen } = req.body;
    const producto = await Product.findByPk(id);
    if (!producto)
      return res.status(404).json({ error: "Producto no encontrado" });

    await producto.update({ name, precio, stock, imagen });
    res.json({ message: "Producto actualizado", producto });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar producto" });
  }
};

// Eliminar
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Product.findByPk(id);
    if (!producto)
      return res.status(404).json({ error: "Producto no encontrado" });

    await producto.destroy();
    res.json({ message: "Producto eliminado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar producto" });
  }
};

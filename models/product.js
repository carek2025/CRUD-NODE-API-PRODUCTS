// models/product.js
module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define(
    "Product",
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      // aquí mapeamos la propiedad "name" del modelo a la columna "nombre" en la BD
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        field: "nombre",
      },
      precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.0,
        field: "precio",
      },
      stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        field: "stock",
      },
      imagen: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
        field: "imagen",
      },
    },
    {
      tableName: "productos",
      timestamps: true,
      underscored: true, // usa created_at y updated_at
    }
  );

  return Product;
};

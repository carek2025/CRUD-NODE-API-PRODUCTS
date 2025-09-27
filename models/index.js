const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");
const config = require("../config/config.js")["development"];

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    dialect: config.dialect,
    port: config.port || 3306,
    logging: false, // Desactiva logs para simplicidad
  }
);

const db = {};

// Cargar sólo archivos .js (excepto este index.js)
fs.readdirSync(__dirname)
  .filter(
    (file) =>
      file.indexOf(".") !== 0 && file !== "index.js" && file.slice(-3) === ".js"
  )
  .forEach((file) => {
    const model = require(path.join(__dirname, file))(
      sequelize,
      Sequelize.DataTypes
    );
    // Garantiza que el modelo quede accesible como db[ModelName]
    db[model.name] = model;
  });

// Si algún modelo tiene asociaciones (associations), aquí podría invocarse:
// Object.keys(db).forEach(modelName => { if (db[modelName].associate) db[modelName].associate(db); });

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;

// const { Sequelize } = require("sequelize");
const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME, // database name
  process.env.DB_USERS,    // username
  process.env.PASSWORD, // password
  {
    host: process.env.DB_HOST,
    dialect:"postgres" ,    // 👈 required
    port: process.env.DB_PORTS || 5432,
    logging: false,
  }
);

// Test connection
sequelize.authenticate()
  .then(() => console.log("✅ Database connected"))
  .catch(err => console.error("❌ DB connection failed:", err));

module.exports = sequelize;
// module.exports = Connection;
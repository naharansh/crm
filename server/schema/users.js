const { DataTypes, UUIDV4 } = require('sequelize')
const sequelize=require('../config/db.js')
const Users=sequelize.define('Users',{
   id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4, // auto-generate UUID
    primaryKey: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: "Name cannot be empty" },
      len: { args: [2, 50], msg: "Name must be between 2 and 50 characters" }
    }
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: {
      notEmpty: { msg: "Email cannot be empty" },
      isEmail: { msg: "Must be a valid email address" }
    }
  },
  role: {
    type: DataTypes.ENUM("admin", "staff"),
    allowNull: false,
    validate: {
      isIn: {
        args: [["admin", "staff"]],
        msg: "Role must be either 'admin' or 'staff'"
      }
    }
  },
  password:{
    type:DataTypes.STRING,
    allowNull:false,
    validate: {
      notEmpty: { msg: "Password cannot be empty" },
      
    }
  }
})
module.exports=Users;
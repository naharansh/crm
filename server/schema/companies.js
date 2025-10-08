const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Users = require("./users");

const Companies = sequelize.define('Companies', {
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
    owner_name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "Name cannot be empty" },
            len: { args: [2, 50], msg: "Name must be between 2 and 50 characters" }
        }
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "Name cannot be empty" },
            len: { args: [2, 10], msg: "Mobile No must be 10 digits" }
        }
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "Address cannot be empty" }
            
        }
    },
    logo:{
        type:DataTypes.STRING,
         allowNull:true,
        validate: {
            notEmpty: { msg: "logo is not empty" }
            
        }

    },
    user_id:{
        type:DataTypes.UUID,
        allowNull:false,
        references:{
            model:Users,
            key:'id'
        }
    }

})
Companies.belongsTo(Users,{foreignKey:'id',as:'uid'})
module.exports=Companies;
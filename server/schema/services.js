const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Users = require("./users");
const Services=sequelize.define('services',{
    id:{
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
    user_id:{
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Users,
            key: 'user_id'
        }

    }
})
Services.belongsTo(Users,{foreignKey:'id',as:'uid'})
module.exports=Services
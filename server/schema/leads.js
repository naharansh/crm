const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Users = require("./users");
const Companies = require("./companies");

const Leads = sequelize.define('leads', {
    id: {
          type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4, // auto-generate UUID
        primaryKey: true,
        allowNull: false
    },
    client_name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "Name cannot be empty" },
            len: { args: [2, 50], msg: "Name must be between 2 and 50 characters" }
        }
    },
    mobile: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "Mobile Number cannot be empty" },
            len: { args: [0, 10], msg: "Mobile Number must be between 10 numbers" }
        }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: { msg: "Email cannot be empty" },
            isEmail: { msg: "Must be a valid email address" }
        }
    },
    from_city: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "from city cannot be empty" },

        }
    },
    to_city: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "to city cannot be empty" },

        }
    },
    price: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
        validate: {
            notEmpty: { msg: "price cannot be empty" },

        }
    },
    date_of_Delevery: {
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
            notEmpty: { msg: "date_of_delevery cannot be empty" },

        }
    },
    service_type: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "service_type cannot be empty" },

        }
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "status cannot be empty" },

        }
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Users,
            key: 'id'
        }
    },
    company_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Companies,
            key: 'id'
        }
    }
}, {
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
})
Leads.belongsTo(Users,{foreignKey:'user_id',as:'uid'})
Leads.belongsTo(Companies,{foreignKey:'company_id',as:'cid'})
module.exports=Leads
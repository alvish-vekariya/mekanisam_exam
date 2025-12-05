import { DataTypes } from "sequelize";
import { sequelize } from "../libs";

export const categoryTypes = ['adventure', 'drama', 'thriller', 'comedy', 'horror'];

export const Category = sequelize.define('Categories', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUID,
        primaryKey: true
    },
    name:{
        type: DataTypes.ENUM(...categoryTypes),
        allowNull: false
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
},{
    timestamps: true,
    freezeTableName: true
})
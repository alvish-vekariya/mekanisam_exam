import { DataTypes } from "sequelize";
import { sequelize } from "../libs";
import { User } from "./users.model";
import { Category } from "./categories.model";


export const Books = sequelize.define('Books', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUID,
        primaryKey: true
    },
    title:{
        type: DataTypes.STRING,
        allowNull: false
    },
    categoryId:{
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: Category,
            key: 'id'
        }
    },
    content:{ // we can use links as well
        type: DataTypes.TEXT,
        allowNull: true
    },
    autherId:{
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
    rating: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0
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
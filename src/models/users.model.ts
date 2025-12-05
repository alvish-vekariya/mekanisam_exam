import { DataTypes } from "sequelize";
import { sequelize } from "../libs";
import bcrypt from "bcryptjs";

export const roles: string[] = ['auther', 'reader'];

export const User = sequelize.define('Users', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUID,
        primaryKey: true
    },
    firstName:{
        type: DataTypes.STRING,
        allowNull: false
    },
    lastName:{
        type: DataTypes.STRING,
        allowNull: true
    },
    password:{
        type: DataTypes.STRING,
        allowNull: false,
        set(val: string) {
            const encryptedPassword = bcrypt.hashSync(val, 10);
            this.setDataValue('password', encryptedPassword);
        },
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    profileType: {
        type: DataTypes.ENUM(...roles),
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
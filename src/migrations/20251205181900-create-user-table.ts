import { DataTypes, QueryInterface } from "sequelize";
import { roles } from "../models";

export default {
    up: async ({context}: {context: QueryInterface})=>{
        const transaction = await context.sequelize.transaction();
        try{
            await context.createTable('Users', {
                id: {
                    type: DataTypes.UUIDV4,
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
                    allowNull: false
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
            }, { transaction });
            if(transaction){
                await transaction.commit();
            }
        }catch(err:any){
            if(transaction){
                await transaction.rollback();
            }
            throw new Error(err.message)
        }
    }
}
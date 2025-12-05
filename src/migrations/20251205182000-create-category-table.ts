import { DataTypes, QueryInterface } from "sequelize";
import { categoryTypes, roles } from "../models";

export default {
    up: async ({context}: {context: QueryInterface})=>{
        const transaction = await context.sequelize.transaction();
        try{
            await context.createTable('Categories', {
                id: {
                    type: DataTypes.UUIDV4,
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
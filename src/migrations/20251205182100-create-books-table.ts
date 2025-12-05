import { DataTypes, QueryInterface } from "sequelize";
import { roles } from "../models";

export default {
    up: async ({ context }: { context: QueryInterface }) => {
        const transaction = await context.sequelize.transaction();
        try {
            await context.createTable('Books', {
                id: {
                    type: DataTypes.UUIDV4,
                    defaultValue: DataTypes.UUID,
                    primaryKey: true
                },
                title: {
                    type: DataTypes.STRING,
                    allowNull: false
                },
                categoryId: {
                    type: DataTypes.UUIDV4,
                    allowNull: false,
                    references: {
                        model: 'Categories',
                        key: 'id'
                    }
                },
                content: { // we can use links as well
                    type: DataTypes.TEXT,
                    allowNull: true
                },
                autherId: {
                    type: DataTypes.UUIDV4,
                    allowNull: false,
                    references: {
                        model: 'Users',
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
                }
            }, { transaction });
            if (transaction) {
                await transaction.commit();
            }
        } catch (err: any) {
            if (transaction) {
                await transaction.rollback();
            }
            throw new Error(err.message)
        }
    }
}
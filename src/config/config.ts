import dotenv from 'dotenv';
import { Dialect } from 'sequelize';

dotenv.config();

export const config = {
    port: process.env.PORT,
    db: {
        username: process.env.DB_CONFIG_USERNAME,
        password: process.env.DB_CONFIG_PASSWORD,
        dialect: (process.env.DB_CONFIG_DIALECT as Dialect) ?? 'postgres',
        port: Number(process.env.DB_CONFIG_PORT), 
        host: process.env.DB_CONFIG_HOST,
        database: process.env.DB_CONFIG_DATABASE
    },
    jwt_secret_key: process.env.JWT_SECRET
}
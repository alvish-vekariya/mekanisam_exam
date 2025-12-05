import { Sequelize } from "sequelize";
import { config } from "../config/config";
import { runMigrations } from "./umzug";

export const sequelize = new Sequelize({
    port: +config.db.port,
    dialect: config.db.dialect,
    database: config.db.database,
    username: config.db.username,
    password: config.db.password,
    host: config.db.host,
    logging: false
});

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        console.log('databse connected!!');
        // await runMigrations();
    } catch (err: any) {
        throw new Error(err.message);
    }
}
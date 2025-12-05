import { SequelizeStorage, Umzug } from "umzug";
import { sequelize } from "./sequelize";

const umzug = new Umzug({
    migrations: { glob: './src/migrations/*.ts' },
    context: sequelize.getQueryInterface(),
    storage: new SequelizeStorage({ sequelize }),
    logger: console,
});

export async function runMigrations(){
    try{
        await umzug.up();
    }catch(err:any){
        throw new Error(err.message);
    }
}
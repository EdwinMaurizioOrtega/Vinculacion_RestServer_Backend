import 'dotenv/config';
import { Sequelize } from 'sequelize';


//Secualizerize
export const db_Connection_MySql = new Sequelize(
     process.env.DB_NAME || 'db_modeloemp',
     process.env.DB_USER || 'root',
     process.env.DB_PASSWORD || '',
     {
          host: process.env.DB_HOST || 'localhost',
          port: Number(process.env.DB_PORT) || 3306,
          dialect: 'mysql',
          logging: false,
     }
);

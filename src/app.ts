import dotenv from 'dotenv';
import Server from './models/Servidores/server.js';


dotenv.config();


const server = new Server();


server.listen();


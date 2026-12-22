import 'dotenv/config';
import { setServers } from 'node:dns';
import server from './server';
import { connectDB } from './config/db';
import colors from 'colors'

const port = Number(process.env.PORT) || 4000;

const dnsServer = process.env.MONGODB_DNS_SERVER;
if (dnsServer) setServers([dnsServer]);

async function startServer() {
    try {
        await connectDB();
        server.listen(port, () => {
            console.log(colors.bgBlue.magenta.italic(`Servidor corriendo en el puerto ${port}`));
        });
    } catch (error) {
        console.error('No se pudo iniciar el servidor:', error);
        process.exit(1);
    }
}

void startServer();

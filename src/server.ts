import "reflect-metadata"
import express from "express"
import cors from "cors"
import routes from './routes';
import { initializeDatabase } from "./database";

const app = express()

app.use(cors())
//origin: ["http://localhost:5000"]

app.use(express.json())

app.use(routes)

async function startServer(): Promise<void> {
    if (!process.env.JWT_SECRET?.trim()) {
        throw new Error("Missing required environment variable: JWT_SECRET");
    }

    const port = Number(process.env.PORT ?? 3000);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error("PORT must be an integer between 1 and 65535");
    }

    await initializeDatabase();
    app.listen(port, () => console.log(`Servidor funcionando na porta ${port}`));
}

startServer().catch((error: unknown) => {
    console.error("Falha ao iniciar a aplicação:", error);
    process.exitCode = 1;
});
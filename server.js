import app from "./app.js";
import { env } from "./src/config/env.js";
import { prisma } from "./src/config/prisma.js";

const startServer = async () => {
    try {
        await prisma.$connect();

        console.log("Database connected successfully");

        app.listen(env.PORT, () => {
            console.log(
                `Server running on http://localhost:${env.PORT}`
            );
        });

    } catch (error) {
        console.error(
            `Server startup failed: ${error.message}`
        );

        await prisma.$disconnect();

        process.exit(1);
    }
};

startServer();
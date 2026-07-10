import Fastify from "fastify";
import cors from "@fastify/cors";
import dotenv from "dotenv";
import locationsRoutes from "./routes/locations.js";
import restaurantsRoutes from "./routes/restaurants.js";

dotenv.config();

const app = Fastify({
  logger: true,
});

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  try {
    await app.register(cors, {
      origin: true,
    });

    await app.register(restaurantsRoutes);
    await app.register(locationsRoutes);
    app.get("/", async () => {
      return {
        message: "Restaurant Guide API is running",
      };
    });

    app.get("/health", async () => {
      return {
        status: "ok",
      };
    });



    await app.listen({
      port: PORT,
      host: "0.0.0.0",
    });

  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

start();
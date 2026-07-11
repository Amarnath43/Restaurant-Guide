import Fastify, { type FastifyError } from "fastify";
import cors from "@fastify/cors";
import dotenv from "dotenv";
import locationsRoutes from "./routes/locations.js";
import restaurantsRoutes from "./routes/restaurants.js";
import rateLimit from "@fastify/rate-limit";

dotenv.config();

if (!process.env.GOOGLE_PLACES_API_KEY) {
  throw new Error('GOOGLE_PLACES_API_KEY is required');
}

const app = Fastify({
  logger: true,
});

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  try {
    await app.register(cors, {
      origin: process.env.ALLOWED_ORIGIN?.split(',') ?? false,
    });

    await app.register(rateLimit, {
      max: 100,
      timeWindow: '1 minute',
    });
    await app.register(import('@fastify/helmet'));

    await app.register(restaurantsRoutes);
    await app.register(locationsRoutes);

    app.setErrorHandler((err: FastifyError, _req, reply) => {
      app.log.error(err);
      const statusCode = err.statusCode ?? 500;

      if (statusCode >= 400 && statusCode < 500) {
        reply.status(statusCode).send({ error: err.message });
      } else {
        reply.status(500).send({ error: 'Internal server error' });
      }
    });

    app.setNotFoundHandler((_req, reply) => {
      reply.status(404).send({ error: 'Route not found' });
    });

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
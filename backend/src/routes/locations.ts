import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { listLocations } from '../controllers/locationsController.js';

const locationsRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.get('/locations', listLocations);
};

export default locationsRoutes;
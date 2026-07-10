import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { getRestaurant, listRestaurants } from '../controllers/restaurantsController.js';

const restaurantsRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.get('/restaurants', listRestaurants);
  fastify.get('/restaurants/:id', getRestaurant);
};

export default restaurantsRoutes;
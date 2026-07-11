import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { getRestaurant, listRestaurants } from '../controllers/restaurantsController.js';

const restaurantsRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.get(
    '/restaurants',
    {
      schema: {
        querystring: {
          type: 'object',
          properties: {
            location: { type: 'string' },
            cuisine: { type: 'string' },
          },
        },
      },
    },
    listRestaurants
  );

  fastify.get(
    '/restaurants/:id',
    {
      schema: {
        params: {
          type: 'object',
          properties: {
            id: { type: 'string', minLength: 1 },
          },
          required: ['id'],
        },
      },
    },
    getRestaurant
  );
};

export default restaurantsRoutes;
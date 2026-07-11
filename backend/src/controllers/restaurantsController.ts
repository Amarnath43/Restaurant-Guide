import type { FastifyRequest, FastifyReply } from 'fastify';
import { getRestaurantById, getRestaurants } from '../services/placesService.js';
import { isValidLocationKey } from '../constants/location.js';
import axios from 'axios';

interface RestaurantsQuery {
  location?: string;
  cuisine?: string;
}

export async function listRestaurants(
  request: FastifyRequest<{ Querystring: RestaurantsQuery }>,
  reply: FastifyReply
) {
  const { location, cuisine } = request.query;

  if (location && !isValidLocationKey(location)) {
    return reply.status(400).send({ error: `Unknown location: ${location}` });
  }

  try {
    const restaurants = await getRestaurants({ location, cuisine });
    return restaurants;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const status = error.response.status;
      if (status >= 400 && status < 500) {
        request.log.error(error);
        return reply.status(400).send({ error: 'Invalid request to Google Places' });
      }
    }
    request.log.error(error);
    return reply.status(502).send({ error: 'Failed to fetch restaurants from Google Places' });
  }
}

export async function getRestaurant(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply
) {
  const { id } = request.params;

  try {
    const restaurant = await getRestaurantById(id);
    return restaurant;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const status = error.response.status;
      if (status === 404) {
        return reply.status(404).send({ error: 'Restaurant not found' });
      }
      if (status >= 400 && status < 500) {
        request.log.error(error);
        return reply.status(400).send({ error: 'Invalid request to Google Places' });
      }
    }
    request.log.error(error);
    return reply.status(502).send({ error: 'Failed to fetch restaurant details from Google Places' });
  }
}
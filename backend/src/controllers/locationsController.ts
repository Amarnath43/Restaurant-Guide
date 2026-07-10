import type { FastifyRequest, FastifyReply } from 'fastify';
import { LOCATIONS } from '../constants/location.js';

export async function listLocations(_request: FastifyRequest, _reply: FastifyReply) {
  return Object.entries(LOCATIONS).map(([key, config]) => ({
    key,
    label: config.label,
  }));
}
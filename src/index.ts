import fastifyJwt from '@fastify/jwt';
import Fastify from 'fastify';
import { ZodError } from 'zod';
import { routes } from './routes/index.js';

const fastify = Fastify()

fastify.register(routes);

fastify.register(fastifyJwt, {
  secret: process.env.JWT_SECRET!
})

fastify.setErrorHandler((err, request, reply) => {
  if (err instanceof ZodError) {
    return reply.code(400).send({ errors: err.issues })
  }

  console.log(err);
  return reply.code(500).send({ error: 'Internal Server Error.' })
})

fastify.listen({
  port: 3001
}).then(() => console.log('Server started at http://localhost:3001 🚀'))

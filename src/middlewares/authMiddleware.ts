import { onRequestAsyncHookHandler } from "fastify";

export const authMiddleware: onRequestAsyncHookHandler = async (request, reply) => {
  try {
    await request.jwtVerify();
  } catch {
    return reply.code(401).send({ error: "Invalid Access Token." })
  }
}

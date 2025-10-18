import { OrganizationRole } from "@prisma/client";
import { onRequestAsyncHookHandler } from "fastify";
import { db } from "../lib/db";

type ValidatePermissionMiddleware = (requiredRoles?: OrganizationRole[]) => onRequestAsyncHookHandler;

export const validatePermissionMiddleware: ValidatePermissionMiddleware = (requiredRoles) => {
  return async (request, reply) => {
    try {
      const { 'x-org-id': organizationId } = request.headers;

      if (!organizationId || typeof organizationId !== 'string') {
        return reply.status(403).send({ error: "Organization is missing." })
      }

      const { sub: userId } = request.user;

      const organizationUser = request.organizationUser || await db.organizationUser.findUnique({
        where: {
          userId_organizationId: {
            organizationId,
            userId,
          }
        },
      })

      if (!organizationUser || (requiredRoles && !requiredRoles.includes(organizationUser.role))) {
        return reply.code(403).send({ error: 'You don\'t have enough permissions.' });
      }

      request.organizationUser = organizationUser;
    } catch {
      return reply.code(403).send({ error: 'You don\'t have enough permissions.' })
    }
  }
}

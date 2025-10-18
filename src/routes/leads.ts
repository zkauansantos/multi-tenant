import { OrganizationRole } from "@prisma/client";
import { FastifyPluginAsync } from "fastify";
import { routeAdapter } from "../adapters/routeAdapter";
import { makeCreateLeadController } from "../factories/makeCreateLeadController";
import { makeGetLeadsController } from "../factories/makeListLeadsController";
import { validatePermissionMiddleware } from "../middlewares/validatePermissionMiddleware";

export const leadsRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook('onRequest', validatePermissionMiddleware());

  fastify.get('/', routeAdapter(makeGetLeadsController));
  fastify.post(
    '/',
    { onRequest: [validatePermissionMiddleware([OrganizationRole.OWNER, OrganizationRole.ADMIN])] },
    routeAdapter(makeCreateLeadController)
  );
};

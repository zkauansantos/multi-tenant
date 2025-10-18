import { FastifyPluginAsync } from "fastify";
import { routeAdapter } from "../adapters/routeAdapter";
import { makeGetOrgUsersController } from "../factories/makeGetOrgUsersController";
import { makeGetUserOrgsController } from "../factories/makeGetUserOrgsController";
import { validatePermissionMiddleware } from "../middlewares/validatePermissionMiddleware";

export const organizationsRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/', routeAdapter(makeGetUserOrgsController, { orgRequired: false }));

  fastify.get(
    '/users',
    { onRequest: [validatePermissionMiddleware(['OWNER', 'ADMIN'])] },
    routeAdapter(makeGetOrgUsersController)
  );
};




/// -----------

import { FastifyReply, FastifyRequest } from "fastify";
import { IController } from "../interfaces/IController";

type FactoryWithTenant = ((tenantId: string) => IController);
type FactoryWithoutTenant = (() => IController);
type ControllerFactory = FactoryWithTenant | FactoryWithoutTenant;

export function routeAdapter(
  controllerFactory: FactoryWithTenant,
  options?: { orgRequired: true }
): (request: FastifyRequest, reply: FastifyReply) => unknown;

export function routeAdapter(
  controllerFactory: FactoryWithoutTenant,
  options?: { orgRequired: false }
): (request: FastifyRequest, reply: FastifyReply) => unknown;


export function routeAdapter(
  controllerFactory: ControllerFactory,
  options = { orgRequired: true }
) {
  return (request: FastifyRequest, reply: FastifyReply) => {
    if (!options.orgRequired) {
      const controller = (controllerFactory as FactoryWithoutTenant)();

      return controller.handler(request, reply);
    }

    const { 'x-org-id': organizationId } = request.headers;

    if (!organizationId || typeof organizationId !== 'string') {
      reply.status(403).send({ error: "Organization is missing." })
      return;
    }

    const controller = controllerFactory(organizationId);

    return controller.handler(request, reply);

  }
}



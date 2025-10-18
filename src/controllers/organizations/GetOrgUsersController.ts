import type { FastifyReply, FastifyRequest } from "fastify";
import { OrganizationsRepository } from "../../repositories/OrganizationsRepository";

export class GetOrgUsersController {
  constructor(private readonly orgsRepo: OrganizationsRepository) { }

  async handler(_: FastifyRequest, reply: FastifyReply) {
    const users = await this.orgsRepo.findUsersByOrganizationId();

    return reply.code(200).send({ users });
  }
}

import type { FastifyReply, FastifyRequest } from "fastify";
import { OrganizationsRepository } from "../../repositories/OrganizationsRepository";

export class GetUserOrgsController {
  constructor(private readonly orgsRepo: OrganizationsRepository) { }

  async handler(request: FastifyRequest, reply: FastifyReply) {
    const { sub: userId } = request.user;

    const organizations = await this.orgsRepo.findOrgsByUserId(userId);

    return reply.code(200).send({ organizations });
  }
}

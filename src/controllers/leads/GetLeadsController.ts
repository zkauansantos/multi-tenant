import type { FastifyReply, FastifyRequest } from "fastify";
import { IController } from "../../interfaces/IController";
import { LeadsRepository } from "../../repositories/LeadsRepository";


export class GetLeadsController implements IController {
  constructor(private readonly leadsRepo: LeadsRepository) { }

  async handler(request: FastifyRequest, reply: FastifyReply) {
    const { organizationId } = request.organizationUser;

    const leads = await this.leadsRepo.findAll(organizationId);

    return reply.code(200).send({ leads })
  }
}

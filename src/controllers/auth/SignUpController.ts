import { OrganizationRole } from "@prisma/client";
import { hash } from "bcryptjs";
import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { db } from "../../lib/db.js";

const schema = z.object({
  user: z.object({
    name: z.string().min(1),
    email: z.email().min(1),
    password: z.string().min(1),
  }),
  organization: z.object({
    name: z.string().min(1)
  })
})

export class SignUpController {
  static async handler(request: FastifyRequest, reply: FastifyReply) {
    const { organization, user } = schema.parse(request.body);

    const userAlreadyExists = await db.user.findUnique({
      where: {
        email: user.email,
      },
      select: { id: true }
    })

    if (userAlreadyExists) {
      return reply.code(409).send({ error: "This email is already in use." })
    }

    const hashedPassword = await hash(user.password, 12);

    const { id } = await db.user.create({
      data: {
        email: user.email,
        name: user.name,
        password: hashedPassword,
        organizations: {
          create: {
            role: OrganizationRole.OWNER,
            organization: {
              create: {
                name: organization.name
              }
            }
          }
        }
      }
    })

    return reply.code(201).send({ id })
  }
}

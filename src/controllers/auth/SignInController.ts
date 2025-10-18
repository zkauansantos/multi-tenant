import { compare } from "bcryptjs";
import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { db } from "../../lib/db.js";

const schema = z.object({
  email: z.email().min(1),
  password: z.string().min(1),
})

export class SignInController {
  static async handler(request: FastifyRequest, reply: FastifyReply) {
    const { email, password } = schema.parse(request.body);

    const user = await db.user.findUnique({
      where: {
        email,
      },
      select: { id: true, password: true }
    })

    if (!user || !(await compare(password, user.password))) {
      return reply.code(401).send({ error: "Invalid Credentials." })
    }

    const accessToken = request.server.jwt.sign({
      sub: user.id,
    });

    return reply.code(201).send({ accessToken })
  }
}

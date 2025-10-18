import { OrganizationRole } from '@prisma/client';
import 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    organizationUser: {
      userId: string;
      organizationId: string;
      role: OrganizationRole;
    }
  }
}

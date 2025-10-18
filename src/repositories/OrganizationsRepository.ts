import { db } from "../lib/db";

type CreateParams = {
  email: string;
  name: string;
  phone: string;
}

export class OrganizationsRepository {
  constructor(private readonly organizationId?: string) { }

  findOrgsByUserId(userId: string) {
    return db.$queryRaw`
      SELECT
        org.name,
        org.id
      FROM "organizations_users" orgusers
      JOIN "organizations" org ON org.id = orgusers.organization_id
      WHERE orgusers.user_id = ${userId}::uuid
    `;
  }

  findUsersByOrganizationId() {
    if (!this.organizationId) {
      throw new Error("Organization not found.")
    }

    return db.$queryRaw`
    SELECT
      orgusers.role,
      u.name,
      u.email,
      u.id
    FROM "organizations_users" orgusers
    JOIN "users" u ON u.id = orgusers.user_id
    WHERE orgusers.organization_id = ${this.organizationId}::uuid
  `;
  }
}

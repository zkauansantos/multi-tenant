import { db } from "../lib/db";

type CreateParams = {
  email: string;
  name: string;
  phone: string;
}

export class LeadsRepository {
  constructor(private readonly organizationId: string) { }

  findAll(organizationId: string) {
    return db.lead.findMany({
      where: {
        organizationId,
      }
    })
  }

  create({ email, name, phone }: CreateParams) {
    return db.lead.create({
      data: {
        email,
        name,
        phone,
        organizationId: this.organizationId
      }
    })

  }
}

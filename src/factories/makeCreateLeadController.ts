import { CreateLeadController } from "../controllers/leads/CreateLeadController";
import { LeadsRepository } from "../repositories/LeadsRepository";

export function makeCreateLeadController(organizationId: string){
  return new CreateLeadController(new LeadsRepository(organizationId))
}

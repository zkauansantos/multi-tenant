import { GetLeadsController } from "../controllers/leads/GetLeadsController";
import { makeLeadsRepository } from "./makeLeadsRepository";

export function makeGetLeadsController(organizationId: string) {
  return new GetLeadsController(makeLeadsRepository(organizationId))
}

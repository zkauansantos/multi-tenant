import { GetUserOrgsController } from "../controllers/organizations/GetUserOrgsController";
import { makeOrganizationsRepository } from "./makeOrganizationsRepository";

export function makeGetUserOrgsController(organizationId?: string) {
  return new GetUserOrgsController(makeOrganizationsRepository(organizationId))
}

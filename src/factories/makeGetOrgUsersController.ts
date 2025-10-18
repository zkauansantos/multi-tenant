import { GetOrgUsersController } from "../controllers/organizations/GetOrgUsersController";
import { makeOrganizationsRepository } from "./makeOrganizationsRepository";

export function makeGetOrgUsersController(organizationId: string){
  return new GetOrgUsersController(makeOrganizationsRepository(organizationId))
}

import type { Workplace } from "@prisma/client";
import type { WorkplaceDTO } from "./workplaces.schemas";
export declare function toWorkplaceDTO(workplace: Workplace): WorkplaceDTO;

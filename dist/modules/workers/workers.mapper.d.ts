import type { Worker } from "@prisma/client";
import type { WorkerDTO } from "./workers.schemas";
export declare function toWorkerDTO(worker: Worker): WorkerDTO;

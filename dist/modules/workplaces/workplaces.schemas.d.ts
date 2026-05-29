import { Workplace } from "@prisma/client";
import { z } from "zod";
import { Serialized } from "../shared/shared.types";
export declare const enum WorkplaceStatus {
    ACTIVE = 0,
    SUSPENDED = 1,
    CLOSED = 2
}
export declare const createWorkplaceSchema: z.ZodObject<{
    name: z.ZodString;
    location: z.ZodString;
    shard: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    location: string;
    name: string;
    shard?: number | undefined;
}, {
    location: string;
    name: string;
    shard?: number | undefined;
}>;
export type CreateWorkplace = z.infer<typeof createWorkplaceSchema>;
export type WorkplaceDTO = Serialized<Omit<Workplace, "shard">>;

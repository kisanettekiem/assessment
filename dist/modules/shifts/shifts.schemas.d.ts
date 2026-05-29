import { Shift } from "@prisma/client";
import { z } from "zod";
import { Serialized } from "../shared/shared.types";
export declare const createShiftSchema: z.ZodObject<{
    startAt: z.ZodString;
    endAt: z.ZodString;
    workerId: z.ZodOptional<z.ZodString>;
    workplaceId: z.ZodNumber;
    jobType: z.ZodString;
    shard: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    startAt: string;
    endAt: string;
    workplaceId: number;
    jobType: string;
    shard?: number | undefined;
    workerId?: string | undefined;
}, {
    startAt: string;
    endAt: string;
    workplaceId: number;
    jobType: string;
    shard?: number | undefined;
    workerId?: string | undefined;
}>;
export type CreateShift = z.infer<typeof createShiftSchema>;
export declare const getShiftsQuerySchema: z.ZodObject<{
    workerId: z.ZodOptional<z.ZodUnion<[z.ZodEffects<z.ZodLiteral<"null">, null, "null">, z.ZodEffects<z.ZodLiteral<"">, undefined, "">, z.ZodNumber]>>;
    jobType: z.ZodOptional<z.ZodString>;
    location: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodNumber>;
    shard: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    page?: number | undefined;
    shard?: number | undefined;
    workerId?: number | null | undefined;
    jobType?: string | undefined;
    location?: string | undefined;
}, {
    page?: number | undefined;
    shard?: number | undefined;
    workerId?: number | "" | "null" | undefined;
    jobType?: string | undefined;
    location?: string | undefined;
}>;
export type GetShiftsQuery = z.infer<typeof getShiftsQuerySchema>;
export type ShiftDTO = Serialized<Omit<Shift, "shard">>;

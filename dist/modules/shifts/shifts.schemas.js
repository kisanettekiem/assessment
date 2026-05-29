"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getShiftsQuerySchema = exports.createShiftSchema = void 0;
const zod_1 = require("zod");
const constants_1 = require("../shared/constants");
exports.createShiftSchema = zod_1.z.object({
    startAt: zod_1.z.string(),
    endAt: zod_1.z.string(),
    workerId: zod_1.z.string().optional(),
    workplaceId: zod_1.z.number(),
    jobType: zod_1.z.string(),
    shard: zod_1.z.number().int().min(0).max(constants_1.MAX_SHARDS).optional(),
});
exports.getShiftsQuerySchema = zod_1.z.object({
    workerId: zod_1.z
        .union([
        zod_1.z.literal("null").transform(() => null),
        zod_1.z.literal("").transform(() => undefined),
        zod_1.z.coerce.number().int().positive(),
    ])
        .optional(),
    jobType: zod_1.z.string().optional(),
    location: zod_1.z.string().optional(),
    page: zod_1.z.coerce.number().int().nonnegative().optional(),
    shard: zod_1.z.coerce.number().int().min(0).max(constants_1.MAX_SHARDS).optional(),
});
//# sourceMappingURL=shifts.schemas.js.map
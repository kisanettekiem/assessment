"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toShiftDTO = toShiftDTO;
const pagination_1 = require("../shared/pagination");
function toShiftDTO(shift) {
    const { createdAt, startAt, endAt, cancelledAt, ...rest } = (0, pagination_1.omitShard)(shift);
    return {
        ...rest,
        createdAt: createdAt.toISOString(),
        startAt: startAt.toISOString(),
        endAt: endAt.toISOString(),
        cancelledAt: cancelledAt?.toISOString() ?? null,
    };
}
//# sourceMappingURL=shifts.mapper.js.map
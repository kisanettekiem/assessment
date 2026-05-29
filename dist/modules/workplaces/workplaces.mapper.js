"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toWorkplaceDTO = toWorkplaceDTO;
const pagination_1 = require("../shared/pagination");
function toWorkplaceDTO(workplace) {
    return (0, pagination_1.omitShard)(workplace);
}
//# sourceMappingURL=workplaces.mapper.js.map
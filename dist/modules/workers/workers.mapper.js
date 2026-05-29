"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toWorkerDTO = toWorkerDTO;
const pagination_1 = require("../shared/pagination");
function toWorkerDTO(worker) {
    return (0, pagination_1.omitShard)(worker);
}
//# sourceMappingURL=workers.mapper.js.map
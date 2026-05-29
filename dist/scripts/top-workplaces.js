"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:3000";
const ACTIVE_STATUS = 0;
async function fetchAllPages(path) {
    let url = `${API_BASE_URL}${path}`;
    const results = [];
    while (url) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${url}: ${response.status}`);
        }
        const body = (await response.json());
        results.push(...body.data);
        if (body.links?.next) {
            url = body.links.next.startsWith("http")
                ? body.links.next
                : `${API_BASE_URL}${body.links.next}`;
        }
        else {
            url = "";
        }
    }
    return results;
}
function isCompletedShift(shift) {
    return (shift.workerId !== null &&
        shift.cancelledAt === null &&
        new Date(shift.endAt) < new Date());
}
async function main() {
    const shifts = await fetchAllPages("/shifts");
    const workplaces = await fetchAllPages("/workplaces");
    const activeWorkplacesById = new Map(workplaces
        .filter((workplace) => workplace.status === ACTIVE_STATUS)
        .map((workplace) => [workplace.id, workplace]));
    const shiftCountByWorkplaceId = new Map();
    for (const shift of shifts) {
        if (!isCompletedShift(shift)) {
            continue;
        }
        if (!activeWorkplacesById.has(shift.workplaceId)) {
            continue;
        }
        shiftCountByWorkplaceId.set(shift.workplaceId, (shiftCountByWorkplaceId.get(shift.workplaceId) ?? 0) + 1);
    }
    const result = Array.from(shiftCountByWorkplaceId.entries())
        .map(([workplaceId, shifts]) => ({
        name: activeWorkplacesById.get(workplaceId).name,
        shifts,
    }))
        .sort((a, b) => b.shifts - a.shifts)
        .slice(0, 3);
    console.log(JSON.stringify(result, null, 2));
}
main().catch((error) => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=top-workplaces.js.map
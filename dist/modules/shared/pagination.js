"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaginationPage = void 0;
exports.getPage = getPage;
exports.nextLink = nextLink;
exports.queryParameters = queryParameters;
exports.getNextPage = getNextPage;
exports.omitShard = omitShard;
const common_1 = require("@nestjs/common");
const constants_1 = require("./constants");
const FIRST_PAGE = 1;
const PAGE_SIZE = 10;
const PAGE_QUERY_PARAM = "page";
const SHARD_QUERY_PARAM = "shard";
const DEFAULT_SHARD = 0;
function parseOptionalInt(value) {
    return value ? parseInt(value, 10) : undefined;
}
function urlWithoutQueryParameters(request) {
    const protocolAndHost = `${request.protocol}://${request.get("Host")}`;
    const pathname = new URL(`${protocolAndHost}${request.originalUrl}`).pathname;
    return `${protocolAndHost}${pathname}`;
}
function getPage(pageNum, shard) {
    return {
        num: pageNum ? pageNum : FIRST_PAGE,
        size: PAGE_SIZE,
        shard: shard !== undefined ? shard : DEFAULT_SHARD
    };
}
function nextLink(parameters) {
    const { nextPage, request } = parameters;
    if (nextPage) {
        const url = new URL(`${request.protocol}://${request.get("Host")}${request.originalUrl}`);
        const searchParams = new URLSearchParams(url.search);
        searchParams.set(PAGE_QUERY_PARAM, nextPage.num.toString());
        if (nextPage.shard !== undefined) {
            searchParams.set(SHARD_QUERY_PARAM, nextPage.shard.toString());
        }
        return `${urlWithoutQueryParameters(request)}?${searchParams.toString()}`;
    }
}
function queryParameters(parameters) {
    const { page, whereFilter } = parameters;
    return {
        take: page.size,
        skip: page.num * page.size,
        where: {
            shard: page.shard ?? DEFAULT_SHARD,
            ...(whereFilter ? whereFilter : {}),
        },
    };
}
async function countOnPage(page, collection, whereFilter) {
    return collection.count(queryParameters({ page, whereFilter }));
}
async function getNextPage(parameters) {
    const { currentPage, collection, whereFilter } = parameters;
    const nextPageNum = currentPage.num + 1;
    const nextPageInShard = getPage(nextPageNum, currentPage.shard);
    const countRemainingInShard = await countOnPage(nextPageInShard, collection, whereFilter);
    if (countRemainingInShard > 0) {
        return nextPageInShard;
    }
    const nextShard = (currentPage.shard ?? DEFAULT_SHARD) + 1;
    if (nextShard > constants_1.MAX_SHARDS) {
        return undefined;
    }
    const pageInNextShard = getPage(FIRST_PAGE, nextShard);
    const countInNextShard = await countOnPage(pageInNextShard, collection, whereFilter);
    if (countInNextShard > 0) {
        return pageInNextShard;
    }
    return undefined;
}
function omitShard(obj) {
    const { shard: _, ...rest } = obj;
    return rest;
}
exports.PaginationPage = (0, common_1.createParamDecorator)((_data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const page = parseOptionalInt(request.query[PAGE_QUERY_PARAM]);
    const shard = parseOptionalInt(request.query[SHARD_QUERY_PARAM]);
    return getPage(page, shard);
});
//# sourceMappingURL=pagination.js.map
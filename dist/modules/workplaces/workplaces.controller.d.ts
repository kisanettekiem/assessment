import { Request } from "express";
import { type Page, PaginatedResponse, type Response } from "../shared/shared.types";
import { type CreateWorkplace, WorkplaceDTO } from "./workplaces.schemas";
import { WorkplacesService } from "./workplaces.service";
export declare class WorkplacesController {
    private readonly service;
    constructor(service: WorkplacesService);
    create(data: CreateWorkplace): Promise<Response<WorkplaceDTO>>;
    getById(id: number): Promise<Response<WorkplaceDTO>>;
    get(request: Request, page: Page): Promise<PaginatedResponse<WorkplaceDTO>>;
}

import { Request } from "express";

export abstract class AuthStrategy {
    constructor() {}

    abstract validate(req: Request): Promise<any>
}
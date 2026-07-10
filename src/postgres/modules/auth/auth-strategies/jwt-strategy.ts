import { Request } from "express";
import { AuthStrategy } from "./auth-strategy";
import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class JwtStrategy implements AuthStrategy {
    constructor(private jwtService: JwtService) {}

    async validate(req: Request): Promise<any> {
        const token = this.extractTokenFromRequest(req);
        if(!token) {
            return null;
        }

        try {
            const payload = await this.jwtService.verifyAsync(token);
            return payload;
        } catch (err) {
            return null;
        }

    }

    extractTokenFromRequest(req: Request): string | undefined {
        const [type, token] = req.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
}
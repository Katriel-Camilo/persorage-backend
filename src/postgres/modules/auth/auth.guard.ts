import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { AuthStrategy } from "./auth-strategies/auth-strategy";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private authStrategy: AuthStrategy) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const payload = await this.authStrategy.validate(request);

        if(!payload) {
            return false;
        }

        request['user'] = payload;
        return true;

    }
}
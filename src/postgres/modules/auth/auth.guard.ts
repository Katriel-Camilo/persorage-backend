import { CanActivate, ExecutionContext, Injectable, Logger } from "@nestjs/common";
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

        Logger.log(payload)

        request['user'] = payload;
        return true;

    }
}
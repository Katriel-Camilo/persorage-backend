import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthStrategy } from "./auth-strategies/auth-strategy";
import { JwtStrategy } from "./auth-strategies/jwt-strategy";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserModel } from "../user/user.entity";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller";
import { AuthGuard } from "./auth.guard";

@Module({
    controllers: [AuthController],
    imports: [
        TypeOrmModule.forFeature([UserModel], 'POSTGRES_CONNECTION'),
        JwtModule.register({
            global: true,
            secret: '12312352asdfnaidhqigh183',
            signOptions: {expiresIn: '24h'}
        })
    ],
    providers:[ 
        AuthService,
        AuthGuard,
        {
            provide: AuthStrategy,
            useExisting: JwtStrategy 
        },
    ],
    exports: [
        AuthGuard,
        AuthStrategy,
    ]
})
export class AuthModule {}
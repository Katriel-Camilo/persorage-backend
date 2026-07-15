import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthStrategy } from "./auth-strategies/auth-strategy";
import { JwtStrategy } from "./auth-strategies/jwt-strategy";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserModel } from "../user/user.entity";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller";
import { AuthGuard } from "./auth.guard";
import { HashingProvider } from "src/common/hashing/hashing.provider";
import { ConfigModule, ConfigService } from "@nestjs/config";

@Module({
    controllers: [AuthController],
    imports: [
        TypeOrmModule.forFeature([UserModel], 'POSTGRES_CONNECTION'),
        JwtModule.registerAsync({
            global: true,
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configService: ConfigService) => ({
                secret: configService.get<string>('JWT_SECRET')
            })
        })
    ],
    providers:[ 
        AuthService,
        AuthGuard,
        {
            provide: AuthStrategy,
            useExisting: JwtStrategy 
        },
        {
            provide: 'HASHING_PROVIDER',
            useFactory: () => {
                return new HashingProvider(12);
            }
        },
        JwtStrategy
    ],
    exports: [
        AuthGuard,
        AuthStrategy,
    ]
})
export class AuthModule {}
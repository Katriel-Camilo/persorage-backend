import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserModel } from "./user.entity";
import { UserService } from "./user.service";
import { UserController } from "./user.controller";
import { AuthModule } from "../auth/auth.module";

@Module({
    controllers: [UserController],
    imports: [
        TypeOrmModule.forFeature([UserModel], 'POSTGRES_CONNECTION'),
        AuthModule
    ],
    providers: [UserService],
})
export class UserModule {}
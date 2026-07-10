import { InjectRepository } from "@nestjs/typeorm";
import { UserModel } from "../user/user.entity";
import { Repository } from "typeorm";
import { ConflictException, Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {
    constructor(@InjectRepository(UserModel, 'POSTGRES_CONNECTION') private userRepository: Repository<UserModel>,
                private jwtService: JwtService
    ) {}

    login = async (username: string, password: string): Promise<{access_token: string}> => {
        const userFound = await this.userRepository.findOne({
            where: {
                username,
                password
            }
        });

        if(userFound) {
            const payload = {sub: userFound.id, username: userFound.username};
            const token = await this.jwtService.signAsync(payload);
            return {access_token: token};
        }

        throw new UnauthorizedException();
    }

    register = async (username: string, password: string) => {
        const userAlreadyExists = await this.userRepository.findOne({
            where: {
                username
            }
        });

        if(userAlreadyExists) {
            Logger.log('Usuário ja existe!')
            Logger.log(userAlreadyExists)
            throw new ConflictException();
        }

        const newUser = new UserModel();
        newUser.username = username;
        newUser.password = password;
        await this.userRepository.save(newUser);
        return;
    }
}
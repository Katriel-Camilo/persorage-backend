import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UserModel } from "./user.entity";
import { Repository } from "typeorm";

@Injectable()
export class UserService {
    constructor(@InjectRepository(UserModel, 'POSTGRES_CONNECTION') private userRepository: Repository<UserModel>) {}

    async listInfo(username: string) {
        const user = await this.userRepository.findOne({
            where: {
                username
            }
        });

        if(!user) {
            throw new NotFoundException();
        }

        return {
            username
        };
    }
}
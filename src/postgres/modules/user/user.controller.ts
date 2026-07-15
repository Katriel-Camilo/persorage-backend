import { Controller, Get, Param, UseGuards } from "@nestjs/common";
import { UserService } from "./user.service";
import { AuthGuard } from "../auth/auth.guard";
import { ApiBearerAuth } from "@nestjs/swagger";

@Controller('user')
export class UserController {
    constructor(private userService: UserService) {}

    @ApiBearerAuth()
    @UseGuards(AuthGuard)
    @Get('list-info/:username')
    async listInfo(@Param('username') username: string): Promise<{ username: string }> {
        return await this.userService.listInfo(username);
    }
}
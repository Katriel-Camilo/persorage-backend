import { Body, Controller, HttpStatus, Post, ValidationPipe } from "@nestjs/common";
import { LoginDto } from "./dtos/login.dto";
import { AuthService } from "./auth.service";
import { RegisterDto } from "./dtos/register.dto";

@Controller('auth')
export class AuthController {
    
    constructor(private authService: AuthService) {}

    @Post('login')
    async login (@Body(new ValidationPipe()) loginDto: LoginDto) {
        return this.authService.login(loginDto.username, loginDto.password);
    }

    @Post('register')
    async register (@Body(new ValidationPipe()) registerDto: RegisterDto) {
        return this.authService.register(registerDto.username, registerDto.password);
    }
}
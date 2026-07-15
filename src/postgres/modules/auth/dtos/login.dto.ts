import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class LoginDto {

    @ApiProperty({
        example: 'username'
    })
    @IsString()
    username!: string;

    @ApiProperty({
        example: '123password321'
    })
    @IsString()
    password!: string;
}
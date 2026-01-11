import { Controller, Body, Post, Get, Request } from '@nestjs/common';
import { CreateUserDTO } from "../user/dto/create-user-dto";
import { User } from '../user/user.entity';
import { UserService } from '../user/user.service';
import { LoginDTO } from './dto/login.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from "@nestjs/passport";


@Controller('auth')
export class AuthController {
    constructor(private userService: UserService) {}
        @Post('signup')
        signup(
            @Body()
            userDTO: CreateUserDTO,
        ): Promise<User> {
            return this.userService.create(userDTO);
        }
    

    @Post('login')
    login(
        @Body()
        loginDTO: LoginDTO,
    ) {
        return this.authService.login(LoginDTO);
    }


    @Get('enable-2fa')
    @UseGuards(JwtAuthGuard)
    enable2FA(
        @Request()
        req,
    ): Promise<Enable2FAType> {
        console.log(req.user);
        return this.authService.enable2FA(req.user.userId);
    }


    @Post('validate-2fa')
    @UseGuards(JwtAuthGuard)
    validate2FA(
        @Request()
        req,
        @Body()
        ValidateTokenDTO: ValidateTokenDTO,
    ): Promise<{ verified: boolean }> {
        return this.authService.validate2FAToken(
            req.user.userId,
            ValidateTokenDTO.token,
        )
    }


    @Get('disable-2fa')
    @UseGuards(JwtAuthGuard)
    disable2FA(
        @Request()
        req,
    ): Promise<UpdateResult> {
        return this.authService.disable2FA(req.user.userId);
    }
}




















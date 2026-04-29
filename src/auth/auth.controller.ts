import { Controller, Body, Post } from '@nestjs/common';
import { SignUpDto } from './dto/signup.dto';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Throttle } from '@nestjs/throttler';


@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {}

    @Post('signup')
    signup(@Body() user: SignUpDto) {
        return this.authService.signup(user);
    }

    @Throttle({ default: { limit: 3, ttl: 60 } })
    @Post('login')
    login(@Body() user: LoginDto) {
        return this.authService.login(user)
    }
}

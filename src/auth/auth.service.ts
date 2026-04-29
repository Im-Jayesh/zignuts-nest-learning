import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { User } from 'src/users/users.interfaces';
import { SignUpDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    users: User[] = [];
    id:number = 1;

    constructor(private jwtService: JwtService) {}

    async signup(user: SignUpDto) {
        const isUser = this.users.find(u => u.email === user.email)

        if(isUser) {
            throw new ConflictException('This email already has an account');
        }

        const hashed = await bcrypt.hash(user.password, 10);
        this.users.push({
            id: this.id,
            email: user.email,
            password: hashed
        })
        this.id += 1
        return {status: "succesful" , message: "User SIgned Up"}
    }

    async login(user: LoginDto) {
        const isUser = this.users.find(u => u.email === user.email)

        if(!isUser) {
            throw new NotFoundException('User not found');
        }

        const isMatch = await bcrypt.compare(user.password, isUser.password);

        if(!isMatch) {
            throw new UnauthorizedException('Invalid credentials')
        }

        const payload = {
            sub: isUser.id,
            email: isUser.email,
        } 

        return {token: this.jwtService.sign(payload)}

    }
}

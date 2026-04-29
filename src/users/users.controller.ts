import { Controller, Param, Get, Post, Body, Delete, Patch, ParseIntPipe, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import type { User } from './users.interfaces';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtGuard } from 'src/auth/jwt/jwt.guard';

@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

    @UseGuards(JwtGuard)
    @Get()
    getAllUsers(): User[] {
        return this.usersService.getAllUsers()
    }

    @UseGuards(JwtGuard)
    @Get(':id')
    getUserById(@Param('id', ParseIntPipe) id : number): User{
        return this.usersService.getUser(id);
    }

    @Post()
    createUser(@Body() user: CreateUserDto): any {
        this.usersService.createUser(user);
        return {message: "User Created"}
    }

    @UseGuards(JwtGuard)
    @Delete(':id')
    deleteUser(@Param('id', ParseIntPipe) id : number): any {
        return this.usersService.deleteUser(id)
    }

    @UseGuards(JwtGuard)
    @Patch(':id')
    updateUser(
    @Param('id') id: number,
    @Body() body: UpdateUserDto,
    ) {
    return this.usersService.updateUser(id, body);
    }
}

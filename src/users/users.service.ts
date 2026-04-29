import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './users.interfaces';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
    users:User[] = [];
    id:number = 1;
    
    createUser(user) {
        this.users.push({
            id: this.id,
            ...user
        })
        this.id += 1
    }

    getUser(id : number) {
        const user = this.users.find(user => user.id === id);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    getAllUsers() {
        return this.users;
    }

    deleteUser(id : number) {
        const user = this.users.find(user => user.id === id)
        if (!user) {
            throw new NotFoundException('User not found');
        }
        this.users = this.users.filter(user => user.id !== id)
        return {message: "User Deleted"}
    }

    updateUser(id : number, user: UpdateUserDto) {
        const index = this.users.findIndex(user => user.id === id);
        if (index === -1) {
            throw new NotFoundException('User not found');
        }
        this.users[index] = { ...this.users[index], ...user };
        return this.users[index];
    }
}

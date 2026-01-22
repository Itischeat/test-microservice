import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersService {
    private users = [
        {
            age: 12,
            name: "alex"
        },
        {
            age: 40,
            name: "dima"
        }
    ];

    findAll() {
        return this.users;
    }
}

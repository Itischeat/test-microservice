import { Inject, Injectable } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { CreateBookDTO } from "./dto/create-book.dto";

@Injectable()
export class BooksService {
    constructor(@Inject("BOOKS_CLIENT") private booksClient: ClientProxy) {}

    async createBook(dto: CreateBookDTO) {
        return this.booksClient.send("books.createBook", dto);
    }
}

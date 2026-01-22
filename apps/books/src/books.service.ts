import { Injectable } from "@nestjs/common";
import { createBookDTO } from "../dto/create-book.dto";

@Injectable()
export class BooksService {
    private books = [
        {
            name: "emerald city"
        }
    ];

    createBook(dto: createBookDTO) {
        this.books.push(dto);
        return this.books;
    }
}

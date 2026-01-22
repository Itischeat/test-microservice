import { Body, Controller, Post } from "@nestjs/common";
import { BooksService } from "./books.service";
import { CreateBookDTO } from "./dto/create-book.dto";

@Controller("books")
export class BooksController {
    constructor(private readonly booksService: BooksService) {}

    @Post()
    async createBook(@Body() dto: CreateBookDTO) {
        return this.booksService.createBook(dto);
    }
}

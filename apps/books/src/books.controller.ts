import { Controller, Get } from "@nestjs/common";
import { BooksService } from "./books.service";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { BOOKS_PATTERNS, createBookDTO } from "@app/contracts";

@Controller()
export class BooksController {
    constructor(private readonly booksService: BooksService) {}

  @MessagePattern(BOOKS_PATTERNS.CREATE)
    createBook(@Payload() dto: createBookDTO) {
        return this.booksService.createBook(dto);
    }
}

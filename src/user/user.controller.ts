import { Controller, Get } from "@nestjs/common";

@Controller()
export class UserController {
    @Get()
    public index() {
        return "user->index";
    }
}
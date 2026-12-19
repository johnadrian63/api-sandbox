import { Controller, Get } from "@nestjs/common";

@Controller("history")
export class UserHistoryController {
    @Get()
    public index() {
        return "user->user-history";
    }
}
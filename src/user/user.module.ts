import { Module } from "@nestjs/common";

import { UserController } from "./user.controller.js";
import { UserHistoryController } from "./user.history.controller.js";

@Module({
    controllers: [
        UserController,
        UserHistoryController,
    ]
})
export class UserModule { }
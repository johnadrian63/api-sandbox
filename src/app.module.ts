import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';

import { AppService } from './app.service.js';
import { SseModule } from './sse/sse.module.js';
import { UserModule } from './user/user.module.js';
import { AppController } from './app.controller.js';
import { EventsModule } from "./events/events.module.js";

@Module({
    imports: [
        EventsModule,
        UserModule,
        SseModule,
        RouterModule.register([
            {
                path: "user",
                module: UserModule
            },
            {
                path: "sse",
                module: SseModule,
            },
        ])
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }

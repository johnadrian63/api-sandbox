import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';

import { AppService } from './app.service.js';
import { SseModule } from './sse/sse.module.js';
import { UserModule } from './user/user.module.js';
import { AppController } from './app.controller.js';
import { EventsModule } from "./events/events.module.js";
import { OllamaModule } from './ollama/ollama.module.js';

@Module({
    imports: [
        EventsModule,
        UserModule,
        SseModule,
        OllamaModule,
        RouterModule.register([
            {
                path: "user",
                module: UserModule
            },
            {
                path: "sse",
                module: SseModule,
            },
            {
                path: "ollama",
                module: OllamaModule,
            },
        ])
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }

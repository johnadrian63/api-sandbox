import { Module } from "@nestjs/common";

import { OllamaController } from "./ollama.controller.js";

@Module({
    controllers: [
        OllamaController
    ]
})
export class OllamaModule { }
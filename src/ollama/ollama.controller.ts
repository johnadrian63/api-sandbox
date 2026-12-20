import { Controller, Get, Res, Sse } from "@nestjs/common";
import type { Response } from "express";

import ollama, { Ollama } from "ollama";

@Controller()
export class OllamaController {
    private readonly apiKey: string = "3e949ae1d608477c84ad73ea40c69cd0.p2PjvETho8V2c6Kw_DHkMK2d";

    @Get("local")
    public async index(@Res() res: Response) {
        try {
            process.stdout.write("processing..");

            const ollam = new Ollama({
                host: "http://localhost:11434"
            });

            const response = await ollam.chat({
                model: "qwen3.5:4b",
                messages: [{ role: "user", content: "What is time? Please make the answer very short." }],
                stream: true
            });
 
            for await (const part of response) {
                if (part.message.thinking) {
                    process.stdout.write(part.message.thinking);
                    // res.send(part.message.thinking);
                }

                if (part.message.content) {
                    process.stdout.write(part.message.content);
                    // res.send(part.message.content);
                }
            }

        } catch (error) {
            return error;
        }
    }

    @Get("cloud")
    public async cloud() {

        try {
            const ollama = new Ollama({
                host: "https://ollama.com",
                headers: {
                    Authorization: "Bearer " + this.apiKey,
                },
            });

            const response = await ollama.chat({
                model: "glm-5.3-flash:cloud",
                messages: [
                    {
                        role: "user",
                        content: "What is time?"
                    }
                ],
                stream: true,
            });

            for await (const part of response) {
                process.stdout.write(part.message.content);
            }
        } catch (error) {

            return error;
        }
    }

    @Get("chat")
    async chat(@Res() res: Response) {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');

        res.write('Hello');
        res.write(' world');

        res.end();
    }
}
import { Controller, Get } from '@nestjs/common';
import { createReadStream } from 'fs';

import { AppService } from './app.service.js';

@Controller()
export class AppController {
    constructor(private readonly appService: AppService) { }

    @Get()
    public getIndex(): string {
        return this.appService.getValue();
    }

    @Get("/json")
    public getJsonResponse() {
        return {
            "data": "JSON Data"
        }
    }

    @Get("/buffer")
    public testBuffer() {
        const buff = Buffer.from("こ");
        const buff1 = Buffer.from("hこello");
        const buff2 = Buffer.from("e");
        const buff3 = Buffer.from("l");

        const buf = Buffer.from("hこeゴطasdfasfsadf");

        console.log([...buf]);
        let i = 0;
        while (i < buf.length) {
            const first = buf[i];
            let size;

            if (first <= 127) size = 1;
            else if (first >= 192 && first <= 223) size = 2;
            else if (first >= 224 && first <= 239) size = 3;
            else if (first >= 240 && first <= 247) size = 4;
            else throw new Error("invalid start byte");

            const charBytes = buf.subarray(i, i + size);
            console.log([...charBytes], "->", charBytes.toString());
            i += size;
        }

        return [
            ...buff,
            buff.subarray(0, 1).toString(),
            buff.subarray(0, 3).toString(),
            "=================",
            ...buff1,
            "=================",
            ...buff2,
            "=================",
            ...buff3,
        ];
    }

    @Get("/readstream")
    public readstream() {
        const d = createReadStream("src/sample.txt", { highWaterMark: 16 });

        d.on("data", (chunk) => {
            console.log("chunk:", [...chunk]);
        });

        return "file stream";
    }
}

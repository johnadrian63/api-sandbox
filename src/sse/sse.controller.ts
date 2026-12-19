import { Controller, Get, Sse } from "@nestjs/common";
import { interval, map, Observable } from "rxjs";

import { MessageEvent } from "./sse.model.js";

@Controller()
export class SseController {
    @Sse()
    public index(): Observable<MessageEvent> {
        return interval(1000)
            .pipe(
                map(() => ({ data: { hello: "world" } }))
            );
    }
}
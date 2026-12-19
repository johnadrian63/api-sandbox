import { Controller, Get, Sse } from "@nestjs/common";
import { interval, map } from "rxjs";

@Controller()
export class SseController {
    @Sse()
    public index() {
        return interval(1000)
            .pipe(
                map(() => ({ data: { hello: "world" } }))
            );
    }
}
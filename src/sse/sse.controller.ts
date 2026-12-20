import { Controller, Sse, MessageEvent, SseSignal } from "@nestjs/common";
import { interval, map, Observable } from "rxjs";

@Controller()
export class SseController {
    @Sse()
    public index(): Observable<MessageEvent> {
        return interval(700)
            .pipe(
                map(() => ({ data: { hello: "world" } }))
            );
    }

    @Sse("stream")
    public stream(@SseSignal() signal: AbortSignal): Observable<MessageEvent> {
        return new Observable<MessageEvent>(subscriber => {
            const timer = setInterval(() => subscriber.next({ data: 'tick' }), 1000);
            const onAbort = () => {
                subscriber.complete();
            };

            signal.addEventListener('abort', onAbort, { once: true });

            return () => {
                clearInterval(timer);
                signal.removeEventListener('abort', onAbort);
            };
        });
    }
}
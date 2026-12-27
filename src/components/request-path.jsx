import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Shows the route a request takes through the stack, with its real result.
export function RequestPath({ stops, request, failure, onSend, children }) {
  const { status, code, ms, count } = request;

  return (
    <section
      aria-labelledby="request-title"
      className="rounded-xl bg-panel p-6 text-panel-foreground sm:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="request-title" className="text-2xl font-semibold">
          Follow a request through your app
        </h2>
        <Button
          onClick={onSend}
          disabled={status === "loading"}
          className="bg-panel-foreground text-panel hover:bg-panel-muted focus-visible:ring-panel-muted"
        >
          Send a request
        </Button>
      </div>

      <div className="relative mt-10">
        <div
          aria-hidden="true"
          className="absolute top-8 right-8 left-8 hidden h-px bg-panel-muted/40 sm:block"
        >
          {count > 0 && (
            <span
              key={count}
              className="absolute -top-1 size-2.25 -translate-x-1/2 animate-travel rounded-full bg-panel-foreground motion-reduce:hidden"
            />
          )}
        </div>
        <ol className="relative flex flex-col gap-6 sm:flex-row sm:justify-between">
          {stops.map(({ name, detail, icon }) => (
            <li
              key={name}
              className="flex items-center gap-4 sm:max-w-56 sm:flex-col sm:items-start sm:not-first:not-last:items-center sm:not-first:not-last:text-center sm:last:items-end sm:last:text-right"
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-lg bg-white">
                <img
                  src={icon}
                  alt=""
                  width="36"
                  height="36"
                  className="size-9"
                />
              </span>
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="block text-sm text-panel-muted">{detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div
        role="status"
        className="mt-10 flex min-h-14 flex-wrap items-center gap-2 border-t border-panel-muted/30 pt-6"
      >
        {status === "failed" && <p>{failure}</p>}
        {status === "succeeded" && (
          <>
            <Badge className="bg-panel-foreground text-panel tabular-nums">
              {code} in {ms} ms
            </Badge>
            {children}
          </>
        )}
      </div>
    </section>
  );
}

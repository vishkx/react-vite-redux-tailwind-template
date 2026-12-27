import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchProducts } from "@/store/slices/productsSlice";

const stack = [
  { name: "Bun", description: "Runtime, package manager and script runner" },
  { name: "Vite", description: "Dev server and production build" },
  { name: "React", description: "User interface" },
  { name: "Redux Toolkit", description: "App state and async requests" },
  { name: "Tailwind CSS", description: "Styling" },
  { name: "shadcn/ui", description: "Components you own and can edit" },
];

export default function Home() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const reload = () =>
    dispatch(fetchProducts())
      .unwrap()
      .then(() => toast.success("Products reloaded"))
      .catch(() => toast.error("Couldn't load products"));

  return (
    <main className="mx-auto flex min-h-svh max-w-4xl flex-col gap-10 px-4 py-12">
      <header className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold tracking-tight">
            React starter
          </h1>
          <p className="text-muted-foreground">
            Edit <code className="font-mono text-sm">src/pages/Home.jsx</code>{" "}
            to begin.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <section
        aria-label="What's included"
        className="grid gap-4 sm:grid-cols-2 md:grid-cols-3"
      >
        {stack.map(({ name, description }) => (
          <Card key={name}>
            <CardHeader>
              <CardTitle>{name}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Live data</CardTitle>
          <CardDescription>
            Fetched from an API, stored in Redux, shown here.
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="sm"
              onClick={reload}
              disabled={status === "loading"}
            >
              <RefreshCw /> Reload
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="flex min-h-6 flex-wrap gap-2">
          {status === "loading" && <Skeleton className="h-6 w-full" />}
          {status === "failed" && (
            <p className="text-sm text-destructive">
              Couldn&apos;t load products. Check your connection and reload.
            </p>
          )}
          {status === "succeeded" &&
            items.map(({ id, title }) => (
              <Badge key={id} variant="secondary">
                {title}
              </Badge>
            ))}
        </CardContent>
      </Card>
    </main>
  );
}

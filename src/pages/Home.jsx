import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { CopyCommand } from "@/components/copy-command";
import { RequestPath } from "@/components/request-path";
import { StackList } from "@/components/stack-list";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { icons, stack } from "@/lib/stack";
import { fetchProducts } from "@/store/slices/productsSlice";

const stops = [
  { name: "React", detail: "The page asks for products", icon: icons.react },
  {
    name: "Redux Toolkit",
    detail: "The store tracks the request",
    icon: icons.redux,
  },
  { name: "Vite", detail: "Serves public/products.json", icon: icons.vite },
];

const commands = [
  { label: "Add a component", command: "bunx shadcn@latest add dialog" },
  { label: "Run the tests", command: "bun run test" },
  { label: "Build for production", command: "bun run build" },
];

export default function Home() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      <header className="flex items-center justify-between py-6">
        <span className="font-semibold">React starter</span>
        <ThemeToggle />
      </header>

      <main className="space-y-16 pt-8 pb-24 sm:pt-14">
        <div className="max-w-3xl space-y-5">
          <h1 className="text-5xl font-bold tracking-tight text-balance sm:text-7xl">
            Your app is running
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            Open{" "}
            <code className="text-base text-foreground">
              src/pages/Home.jsx
            </code>{" "}
            and start editing. Changes show here as soon as you save.
          </p>
        </div>

        <RequestPath
          stops={stops}
          request={products}
          failure="No answer. Check that public/products.json exists, then send another request."
          onSend={() => dispatch(fetchProducts())}
        >
          {products.items.map(({ id, title }) => (
            <Badge
              key={id}
              variant="outline"
              className="border-panel-muted/50 text-panel-foreground"
            >
              {title}
            </Badge>
          ))}
        </RequestPath>

        <StackList title="Your stack" items={stack} />

        <section className="grid gap-4 md:grid-cols-[10rem_1fr] md:gap-8">
          <h2 className="text-2xl font-semibold">Next steps</h2>
          <ul>
            {commands.map((item) => (
              <CopyCommand key={item.command} {...item} />
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

import axios from "@/assets/stack/axios.svg";
import bun from "@/assets/stack/bun.svg";
import react from "@/assets/stack/react.svg";
import reactRouter from "@/assets/stack/react-router.svg";
import redux from "@/assets/stack/redux.svg";
import shadcn from "@/assets/stack/shadcn.svg";
import tailwindcss from "@/assets/stack/tailwindcss.svg";
import vite from "@/assets/stack/vite.svg";
import {
  dependencies,
  devDependencies,
  packageManager,
} from "../../package.json";

const version = (range) => range.replace(/^\D*/, "");

export const icons = { react, redux, vite };

// `adapt` lightens logos that would be too dark in the dark theme
export const stack = [
  {
    name: "React",
    role: "User interface",
    version: version(dependencies.react),
    icon: react,
    href: "https://react.dev",
  },
  {
    name: "Vite",
    role: "Dev server and build",
    version: version(devDependencies.vite),
    icon: vite,
    href: "https://vite.dev",
  },
  {
    name: "Redux Toolkit",
    role: "App state and requests",
    version: version(dependencies["@reduxjs/toolkit"]),
    icon: redux,
    adapt: true,
    href: "https://redux-toolkit.js.org",
  },
  {
    name: "React Router",
    role: "Pages and links",
    version: version(dependencies["react-router"]),
    icon: reactRouter,
    adapt: true,
    href: "https://reactrouter.com",
  },
  {
    name: "Tailwind CSS",
    role: "Styling",
    version: version(devDependencies.tailwindcss),
    icon: tailwindcss,
    href: "https://tailwindcss.com",
  },
  {
    name: "shadcn/ui",
    role: "Components you can edit",
    icon: shadcn,
    adapt: true,
    href: "https://ui.shadcn.com",
  },
  {
    name: "Axios",
    role: "API requests",
    version: version(dependencies.axios),
    icon: axios,
    adapt: true,
    href: "https://axios-http.com",
  },
  {
    name: "Bun",
    role: "Packages, scripts and tests",
    version: version(packageManager),
    icon: bun,
    href: "https://bun.com",
  },
];

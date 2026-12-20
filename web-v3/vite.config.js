import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const backend = "http://127.0.0.1:4188";
const pages = [
  "/api",
  "/forum",
  "/vote",
  "/panel",
  "/login",
  "/logout",
  "/apply",
];
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "127.0.0.1",
    port: 4193,
    strictPort: true,
    proxy: Object.fromEntries(pages.map((path) => [path, backend])),
  },
  preview: { host: "127.0.0.1", port: 4193, strictPort: true },
});

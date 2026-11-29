import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const backend = "http://127.0.0.1:4188";
const pages = [
  "/api",
  "/status",
  "/rules",
  "/staff",
  "/forum",
  "/vote",
  "/panel",
  "/login",
  "/logout",
  "/apply",
  "/assets",
];
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "127.0.0.1",
    port: 4192,
    strictPort: true,
    proxy: Object.fromEntries(pages.map((path) => [path, backend])),
  },
  preview: { host: "127.0.0.1", port: 4192, strictPort: true },
});

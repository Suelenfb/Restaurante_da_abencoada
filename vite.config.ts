import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

// O preset de hospedagem do Nitro é detectado automaticamente (Vercel, Netlify, Cloudflare…).
// Para forçar um destino, use `nitro({ preset: "vercel" })`, por exemplo.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [tanstackStart(), nitro(), viteReact()],
});

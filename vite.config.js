import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE_PATH lets one codebase serve two hosts:
//   - cPanel (own domain)      -> "/"              (default)
//   - GitHub Pages (project)   -> "/My-Portfolio/"
// https://vitejs.dev/config/
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
});

/* global process, Buffer */
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const routes = {
  "/api/chat": () => import("./api/chat.js"),
  "/api/views": () => import("./api/views.js"),
};

// Chạy các hàm trong api/ ngay trong `npm run dev` và `npm run preview`, giống như trên Vercel
const localApi = () => {
  const attach = (server) => {
    for (const [path, load] of Object.entries(routes)) {
      server.middlewares.use(path, async (req, res) => {
        const { POST } = await load();
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const response =
          req.method === "POST"
            ? await POST(new Request(`http://${req.headers.host}${path}`, { method: "POST", headers: req.headers, body: Buffer.concat(chunks) }))
            : new Response(null, { status: 405 });
        res.statusCode = response.status;
        res.setHeader("Content-Type", "application/json");
        res.end(await response.text());
      });
    }
  };
  return { name: "local-api", configureServer: attach, configurePreviewServer: attach };
};

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), "OPENROUTER_"));
  return { plugins: [react(), localApi()] };
});

/* global process, Buffer */
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Chạy api/chat.js ngay trong `npm run dev` và `npm run preview`, giống như trên Vercel
const localApi = () => {
  const attach = (server) => {
    server.middlewares.use("/api/chat", async (req, res) => {
      const { POST } = await import("./api/chat.js");
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const response =
        req.method === "POST"
          ? await POST(new Request(`http://${req.headers.host}/api/chat`, { method: "POST", headers: req.headers, body: Buffer.concat(chunks) }))
          : new Response(null, { status: 405 });
      res.statusCode = response.status;
      res.setHeader("Content-Type", "application/json");
      res.end(await response.text());
    });
  };
  return { name: "local-api", configureServer: attach, configurePreviewServer: attach };
};

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), "OPENROUTER_"));
  return { plugins: [react(), localApi()] };
});

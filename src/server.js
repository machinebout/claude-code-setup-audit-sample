import { createServer } from "node:http";
import { dueDate } from "./due.js";

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/health") return send(res, 200, { ok: true });
  if (url.pathname === "/due") {
    try {
      return send(res, 200, { due: dueDate(url.searchParams.get("issued") || "", Number(url.searchParams.get("terms"))) });
    } catch (e) {
      return send(res, 400, { error: e.message });
    }
  }
  send(res, 404, { error: "not found" });
});

function send(res, status, body) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

server.listen(Number(process.env.PORT) || 3000);

import { createServer } from "node:http";

const server = createServer(async (request, response) => {
  const send = (status, data) => {
    response.writeHead(status, { "Content-Type": "application/json" });
    response.end(JSON.stringify(data));
  };

  if (request.method === "GET" && request.url === "/health") {
    return send(200, { ok: true });
  }

  if (request.headers.apikey !== "playwright-local-only") {
    return send(401, { message: "Invalid test credentials" });
  }

  if (request.method === "POST") {
    let body = "";

    try {
      for await (const chunk of request) {
        body += chunk;
      }

      const payload = JSON.parse(body);
      const pathname = new URL(request.url, "http://localhost").pathname;

      if (pathname === "/rest/v1/rpc/ingest_analytics_event") {
        if (!payload.p_event?.id || !payload.p_event?.session_id) {
          return send(400, { message: "Invalid analytics event" });
        }

        return send(200, true);
      }

      if (pathname === "/rest/v1/analytics_events") {
        response.writeHead(201);
        return response.end();
      }
    } catch {
      return send(400, { message: "Invalid request" });
    }
  }

  return send(404, { message: "Unsupported test endpoint" });
});

server.listen(3101, "127.0.0.1");

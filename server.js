const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "public");
const PORT = Number(process.env.PORT || 3000);
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

function loadEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const i = trimmed.indexOf("=");
    if (i < 0) continue;
    const key = trimmed.slice(0, i).trim();
    const value = trimmed.slice(i + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}
loadEnv();

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(body);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Request too large"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && url.pathname === "/api/health") {
    return send(res, 200, JSON.stringify({ ok: true, app: "ScholarAI", aiConfigured: Boolean(process.env.OPENROUTER_API_KEY) }));
  }

  if (req.method === "POST" && url.pathname === "/api/chat") {
    if (!process.env.OPENROUTER_API_KEY) {
      return send(res, 200, JSON.stringify({
        mode: "demo",
        reply: "OpenRouter API key abhi configure nahi hai. Filhal main demo mode mein hoon. Live AI ke liye project folder mein .env file mein OPENROUTER_API_KEY add karein. Main admissions, scholarships aur university selection ke liye aapko guide kar sakta hoon."
      }));
    }
    try {
      const input = JSON.parse(await readBody(req));
      const question = String(input.message || "").trim().slice(0, 4000);
      if (!question) return send(res, 400, JSON.stringify({ error: "Message is required." }));
      const model = process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "HTTP-Referer": `http://localhost:${PORT}`,
          "X-Title": "ScholarAI Pro"
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: "You are ScholarAI, a helpful Pakistan-focused university admissions and scholarship guide. Reply in the language used by the student (Urdu, Roman Urdu, or English). Be clear and practical. Never invent current deadlines, fees, eligibility rules, or official announcements. If details may change, tell the student to verify on the institution's official website." },
            { role: "user", content: question }
          ],
          temperature: 0.4,
          max_tokens: 800
        })
      });
      const data = await response.json();
      if (!response.ok) {
        const message = data?.error?.message || "OpenRouter request failed.";
        return send(res, 502, JSON.stringify({ error: message }));
      }
      const reply = data?.choices?.[0]?.message?.content || "Mujhe jawab generate karne mein problem hui. Dobara try karein.";
      return send(res, 200, JSON.stringify({ mode: "openrouter", reply }));
    } catch (error) {
      return send(res, 500, JSON.stringify({ error: error.message || "Server error" }));
    }
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, JSON.stringify({ error: "Method not allowed" }));
  }

  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";
  const safePath = path.normalize(path.join(ROOT, pathname));
  if (!safePath.startsWith(ROOT)) return send(res, 403, "Forbidden", "text/plain");
  fs.readFile(safePath, (err, data) => {
    if (err) return send(res, 404, "Not found", "text/plain; charset=utf-8");
    res.writeHead(200, { "Content-Type": MIME[path.extname(safePath)] || "application/octet-stream" });
    if (req.method === "HEAD") return res.end();
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`ScholarAI is running at http://localhost:${PORT}`);
  console.log(`OpenRouter AI: ${process.env.OPENROUTER_API_KEY ? "configured" : "demo mode (add .env key to enable)"}`);
});

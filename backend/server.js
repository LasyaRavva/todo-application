const http = require("http");
const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const PORT = process.env.PORT || 4000;
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "todos.json");

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]", "utf8");
  }
}

function readTodos() {
  ensureDataFile();
  const content = fs.readFileSync(DATA_FILE, "utf8");
  return JSON.parse(content);
}

function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), "utf8");
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(payload));
}

function collectBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });

    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    res.end();
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/todos") {
    const todos = readTodos();
    sendJson(res, 200, todos);
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/todos") {
    try {
      const body = await collectBody(req);
      const title = typeof body.title === "string" ? body.title.trim() : "";

      if (!title) {
        sendJson(res, 400, { message: "Title is required." });
        return;
      }

      const todos = readTodos();
      const newTodo = {
        id: randomUUID(),
        title,
        createdAt: new Date().toISOString()
      };

      todos.unshift(newTodo);
      writeTodos(todos);
      sendJson(res, 201, newTodo);
    } catch (error) {
      sendJson(res, 400, { message: "Invalid JSON body." });
    }
    return;
  }

  if (req.method === "DELETE" && url.pathname.startsWith("/api/todos/")) {
    const id = url.pathname.split("/").pop();
    const todos = readTodos();
    const nextTodos = todos.filter((todo) => todo.id !== id);

    if (nextTodos.length === todos.length) {
      sendJson(res, 404, { message: "Todo not found." });
      return;
    }

    writeTodos(nextTodos);
    sendJson(res, 200, { success: true });
    return;
  }

  sendJson(res, 404, { message: "Route not found." });
});

server.listen(PORT, () => {
  ensureDataFile();
  console.log(`Todo API running on http://localhost:${PORT}`);
});

const http = require("node:http");

const server = http.createServer((req, res) => {
  const timeOfRequest = new Date().toLocaleString();
  console.log(`${req.method}: ${req.originalUrl} - ${timeOfRequest}`);
  const { pathname, searchParams } = new URL(req.url, "http://localhost:8080");
  const method = req.method;
  const url = req.url;
  console.log(method, url);
  let resBody;
  if (method === "GET" && url === "/") {
    resBody = JSON.stringify({ message: "Welcome!" });
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(resBody);
    return;
  }
  if (method === "GET" && url === "/api/joke") {
    resBody = JSON.stringify({
      setup: "What did Deowl say?",
      punchline: "Who?",
    });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(resBody);
    return;
  }
  if (req.method === "GET" && pathname === "/api/rollDie") {
    let quantity = parseInt(searchParams.get("quantity"));
    if (isNaN(quantity) || quantity <= 0) {
      quantity = 1;
    }
    const rolls = [];
    for (let i = 0; i < quantity; i++) {
      rolls.push(Math.floor(Math.random() * 6) + 1);
    }
    resBody = JSON.stringify({ rolls });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(resBody);
    return;
  }
  resBody = JSON.stringify({ error: "Not found" });
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(resBody);
});

server.listen(8080, () => {
  console.log("Server listening on http://localhost:8080");
});

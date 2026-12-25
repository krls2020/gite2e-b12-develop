import http from "node:http";
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end("<!doctype html><title>Develop Bakery</title><h1>Develop Bakery and Cafe</h1><p>Opening hours: Monday to Friday, 7:00 to 16:00</p><p>Phone: 555 0142</p><p>Fresh bread every morning.</p>");
}).listen(port, "0.0.0.0", () => console.log("listening on " + port));

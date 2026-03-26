const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 3000);
const HTML_PATH = path.join(__dirname, "Текстовый документ (2).html");

function sendHtml(res) {
  fs.readFile(HTML_PATH, "utf8", (err, html) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Не удалось прочитать HTML-файл сайта.");
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  });
}

const server = http.createServer((req, res) => {
  // Это статический сайт на одном HTML. Анкоры вида #about работают в браузере.
  if (req.url === "/" || req.url.startsWith("/index.html") || req.url.startsWith("#")) {
    sendHtml(res);
    return;
  }

  // На весь остальной запрос отдаём тот же HTML (чтобы работали ссылки/якоря).
  sendHtml(res);
});

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server running: http://localhost:${PORT}`);
});


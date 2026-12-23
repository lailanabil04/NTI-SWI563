const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((req, res) => {

    if (req.url === "/home") {
        fs.readFile("./views/home.html", (error, data) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });

    } else if (req.url === "/about") {
        fs.readFile("./views/about.html", (error, data) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });

    } else if (req.url === "/contact") {
        fs.readFile("./views/contact.html", (error, data) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });

    } else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page Not Found</h1>");
    }

});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
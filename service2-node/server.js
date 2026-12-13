
const http = require("node:http");
const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const path = require("node:path");

// Tao thu muc luu database
const dataDir = path.join(__dirname, "data");
fs.mkdirSync(dataDir, { recursive: true });

// Ket noi SQLite
const db = new DatabaseSync(
    path.join(dataDir, "products.db")
);

// Tao bang product
db.exec(`
    CREATE TABLE IF NOT EXISTS product (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        price REAL NOT NULL
    )
`);

// Them 5 san pham mau neu bang rong
const result = db.prepare(
    "SELECT COUNT(*) AS total FROM product"
).get();

if (result.total === 0) {
    const insert = db.prepare(
        "INSERT INTO product (id, name, price) VALUES (?, ?, ?)"
    );

    insert.run(1, "iPhone 16", 25000000);
    insert.run(2, "Samsung Galaxy S24", 18000000);
    insert.run(3, "Dell Inspiron", 21000000);
    insert.run(4, "Logitech Mouse", 500000);
    insert.run(5, "ASUS Monitor", 4500000);
}

// Khoi tao HTTP Server
const server = http.createServer((req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    if (req.method === "GET" && req.url === "/api/products") {
        const products = db.prepare(
            "SELECT id, name, price FROM product ORDER BY id"
        ).all();

        res.writeHead(200);
        res.end(JSON.stringify(products));
        return;
    }

    if (req.method === "GET" && req.url === "/health") {
        res.writeHead(200);
        res.end(JSON.stringify({
            status: "OK",
            service: "service2-node",
            student: "LeDinhVanRon"
        }));
        return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: "Not found" }));
});

// Lang nghe cong 3000 trong container
server.listen(3000, "0.0.0.0", () => {
    console.log("Node service running on port 3000");
});

const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data", "database.json");

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use("/style.css", express.static(path.join(__dirname, "style.css")));
app.use("/script.js", express.static(path.join(__dirname, "script.js")));

async function readDatabase() {
    const rawData = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(rawData);
}

async function writeDatabase(data) {
    await fs.writeFile(DATA_FILE, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function createId(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function cleanText(value) {
    return String(value || "").trim();
}

function findProduct(database, id) {
    return database.products.find((product) => product.id === id);
}

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/health", (req, res) => {
    res.json({
        ok: true,
        service: "Chhappan Bhog API",
        timestamp: new Date().toISOString()
    });
});

app.get("/api/products", async (req, res, next) => {
    try {
        const database = await readDatabase();
        const category = cleanText(req.query.category).toLowerCase();
        const search = cleanText(req.query.search).toLowerCase();

        let products = database.products;

        if (category) {
            products = products.filter((product) => product.category.toLowerCase() === category);
        }

        if (search) {
            products = products.filter((product) => {
                return `${product.name} ${product.category} ${product.note}`.toLowerCase().includes(search);
            });
        }

        res.json({
            count: products.length,
            products
        });
    } catch (error) {
        next(error);
    }
});

app.get("/api/products/:id", async (req, res, next) => {
    try {
        const database = await readDatabase();
        const product = findProduct(database, req.params.id);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        next(error);
    }
});

app.get("/api/categories", async (req, res, next) => {
    try {
        const database = await readDatabase();
        const categories = [...new Set(database.products.map((product) => product.category))];
        res.json({ categories });
    } catch (error) {
        next(error);
    }
});

app.post("/api/orders", async (req, res, next) => {
    try {
        const customerName = cleanText(req.body.customerName);
        const phone = cleanText(req.body.phone);
        const productId = cleanText(req.body.productId);
        const quantity = cleanText(req.body.quantity || "1");
        const message = cleanText(req.body.message);

        if (!customerName || !phone || !productId) {
            return res.status(400).json({
                error: "customerName, phone and productId are required"
            });
        }

        const database = await readDatabase();
        const product = findProduct(database, productId);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        const order = {
            id: createId("order"),
            customerName,
            phone,
            productId,
            productName: product.name,
            quantity,
            message,
            status: "new",
            createdAt: new Date().toISOString()
        };

        database.orders.push(order);
        await writeDatabase(database);

        res.status(201).json({
            message: "Order request saved successfully",
            order
        });
    } catch (error) {
        next(error);
    }
});

app.get("/api/orders", async (req, res, next) => {
    try {
        const database = await readDatabase();
        res.json({
            count: database.orders.length,
            orders: database.orders
        });
    } catch (error) {
        next(error);
    }
});

app.post("/api/contact", async (req, res, next) => {
    try {
        const name = cleanText(req.body.name);
        const phone = cleanText(req.body.phone);
        const message = cleanText(req.body.message);

        if (!name || !phone || !message) {
            return res.status(400).json({
                error: "name, phone and message are required"
            });
        }

        const database = await readDatabase();
        const inquiry = {
            id: createId("contact"),
            name,
            phone,
            message,
            createdAt: new Date().toISOString()
        };

        database.contacts.push(inquiry);
        await writeDatabase(database);

        res.status(201).json({
            message: "Contact inquiry saved successfully",
            inquiry
        });
    } catch (error) {
        next(error);
    }
});

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({
        error: "Something went wrong on the server"
    });
});

app.listen(PORT, () => {
    console.log(`Chhappan Bhog backend running at http://localhost:${PORT}`);
});

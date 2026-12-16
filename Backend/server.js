
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./store.db", (err) => {
    if (err) {
        console.log("Database Error:", err.message);
    } else {
        console.log("Database Connected!");
    }
});

// Create database tables
db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            price REAL NOT NULL,
            image TEXT,
            description TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_name TEXT NOT NULL,
            phone TEXT NOT NULL,
            address TEXT NOT NULL,
            items TEXT NOT NULL,
            total REAL NOT NULL,
            status TEXT DEFAULT 'Pending',
            order_date TEXT
        )
    `);
});

// Test route
app.get("/", (req, res) => {
    res.send("Code Alpha Smart Shopping Backend is Running!");
});

// Get all products
app.get("/api/products", (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Add a product to database
app.post("/api/products", (req, res) => {
    const { id, name, category, price, image, description } = req.body;

    if (!name || !category || price === undefined) {
        return res.status(400).json({ message: "Product details are required." });
    }

    db.run(
        `INSERT INTO products (id,name,category,price,image,description)
         VALUES (?,?,?,?,?,?)`,
        [id || null, name, category, price, image || "", description || ""],
        function (err) {
            if (err) return res.status(400).json({ error: err.message });
            res.json({ message: "Product saved!", productId: this.lastID });
        }
    );
});

// User registration
app.post("/api/register", async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required." });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        db.run(
            "INSERT INTO users (name,email,password) VALUES (?,?,?)",
            [name, email.toLowerCase(), hashedPassword],
            function (err) {
                if (err) {
                    return res.status(400).json({ message: "Email already registered." });
                }

                res.json({
                    message: "Registration successful!",
                    userId: this.lastID
                });
            }
        );
    } catch (error) {
        res.status(500).json({ message: "Registration failed." });
    }
});

// User login
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    db.get(
        "SELECT * FROM users WHERE email = ?",
        [email.toLowerCase()],
        async (err, user) => {
            if (err) return res.status(500).json({ message: "Database error." });

            if (!user) {
                return res.status(401).json({ message: "User not found." });
            }

            const match = await bcrypt.compare(password, user.password);

            if (!match) {
                return res.status(401).json({ message: "Incorrect password." });
            }

            res.json({
                message: "Login successful!",
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }
            });
        }
    );
});

// Place an order
app.post("/api/orders", (req, res) => {
    const { name, phone, address, items, total } = req.body;

    if (!name || !phone || !address || !items || total === undefined) {
        return res.status(400).json({ message: "Complete order details are required." });
    }

    db.run(
        `INSERT INTO orders
        (user_name,phone,address,items,total,order_date)
        VALUES (?,?,?,?,?,?)`,
        [
            name,
            phone,
            address,
            JSON.stringify(items),
            total,
            new Date().toISOString()
        ],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });

            res.json({
                message: "Order placed successfully!",
                orderId: this.lastID
            });
        }
    );
});

// Get all orders
app.get("/api/orders", (req, res) => {
    db.all("SELECT * FROM orders ORDER BY id DESC", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });

        const orders = rows.map(order => ({
            ...order,
            items: JSON.parse(order.items)
        }));

        res.json(orders);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Code Alpha server running at http://localhost:${PORT}`);
});

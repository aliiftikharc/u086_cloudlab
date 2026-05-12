const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

let users = [];

app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    users.push({
        username,
        password: hashed
    });

    res.json({ message: "User registered" });
});

app.post("/login", async (req, res) => {

    const { username, password } = req.body;

    const user = users.find(u => u.username === username);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
        return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
        { username },
        "secretkey"
    );

    res.json({ token });
});

app.listen(3000, () => {
    console.log("Auth Service Running");
});

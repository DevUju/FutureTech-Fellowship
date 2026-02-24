const express = require("express");

const router = express.Router();

// Sample User Data

const users = [
    {id: 1, name: "Alice", age: 20, email: "alice@gmail.com"},
    {id: 2, name: "Bob", age: 25, email: "bob@gmail.com"},
    {id: 3, name: "Charlie", age: 30, email: "charlie@gmail.com"}
];

router.get("/", (req, res) => {
    res.json(users);
});

router.get("/:id", (req, res) => {
    const userId = req.params.id;
    const user = users.find((user) => user.id === parseInt(userId));

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({error: "User not found!"});
    }
})

module.exports = router;
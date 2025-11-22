const express = require('express');
const router = express.Router();

let messages = ["Hello Benedicte", "Hello Again", "Hello Once More"];

// GET all messages
router.get("/", (req, res) => {
    res.json({
        status: "success",
        data: messages
    });
});

// GET message by ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    if (isNaN(id) || id < 0 || id >= messages.length) {
        return res.status(404).json({
            status: "error",
            message: "This message does not exist"
        });
    }

    res.json(messages[id]);
});

// POST new message
router.post("/", (req, res) => {
    const message = req.body.message;

    if (!message) {
        return res.status(400).json({
            status: "error",
            message: "Message is required"
        });
    }

    messages.push(message);
    res.json({
        status: "success",
        data: message
    });
});

module.exports = router;

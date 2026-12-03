
const express = require("express");
const router = express.Router();

const Contact = require("../model/contact");

router.post("/", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all fields."
            });
        }

        const newContact = new Contact({
            name,
            email,
            subject,
            message
        });

        await newContact.save();

        console.log("New Contact Message Saved:", name);

        res.status(201).json({
            success: true,
            message: "Thank you! Your message has been sent successfully."
        });

    } catch (error) {
        console.error("Contact Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to save your message."
        });
    }
});

module.exports = router;

require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const Application = require("./models/Application");
const authRoutes = require("./routes/authRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

connectDB();

app.use(express.json()); // so Express can read JSON bodies
app.use("/api/auth", authRoutes);
app.use("/api/applications", authMiddleware, applicationRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Server is running" });
});

app.post("/test-application", async (req, res) => {
    try {
        const application = await Application.create({
            userId: "507f1f77bcf86cd799439011",
            company: "Google",
            role: "Frontend Developer",
            jobUrl: "https://careers.google.com",
            notes: "Applied via referral",
        });

        res.status(201).json({ success: true, data: application });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.listen(5001, () => {
    console.log(`Server running on port ${process.env.PORT}`|| 5001);
});
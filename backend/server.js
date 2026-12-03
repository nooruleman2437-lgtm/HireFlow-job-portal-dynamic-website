const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();


// =================================
// MIDDLEWARE
// =================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// =================================
// FRONTEND CONNECTION
// =================================

app.use(express.static(
    path.join(__dirname, "../frontend")
));


// =================================
// JOB ROUTES
// =================================

const jobRoutes = require("./route/jobRoute");

app.use("/api/jobs", jobRoutes);


//contact route//
const contactRoutes = require("./route/contactroute");

app.use("/api/contact", contactRoutes);


// =================================
// HOME API
// =================================

app.get("/api", (req, res) => {

    res.send("HireFlow Backend is Working!");

});


// =================================
// MONGODB CONNECTION
// =================================

mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("================================");

    console.log("MongoDB Connected Successfully!");

    console.log("================================");


    const PORT = process.env.PORT || 3000;


    app.listen(PORT, () => {

        console.log("HireFlow Server Started!");

        console.log(
            `Server: http://localhost:${PORT}`
        );

        console.log(
            `Jobs API: http://localhost:${PORT}/api/jobs`
        );

    });

})

.catch((error) => {

    console.log(
        "MongoDB Connection Failed:",
        error.message
    );

});
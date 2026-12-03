const mongoose = require("mongoose");

const dotenv = require("dotenv");

const Job = require("./model/Job");

dotenv.config();


const sampleJobs = [

    {
        title: "Frontend Developer",
        company: "Tech Solutions",
        category: "development",
        location: "Remote",
        salary: "$800 - $1200/month",
        type: "Full Time",
        experience: "1-2 Years",
        vacancies: 3,
        description: "Develop modern and responsive websites using HTML, CSS and JavaScript.",
        requirements: [
            "HTML",
            "CSS",
            "JavaScript",
            "React"
        ]
    },

    {
        title: "Graphic Designer",
        company: "Creative Studio",
        category: "design",
        location: "Lahore, Pakistan",
        salary: "$500 - $700/month",
        type: "Part Time",
        experience: "1 Year",
        vacancies: 2,
        description: "Create attractive graphics, social media posts and branding materials.",
        requirements: [
            "Canva",
            "Photoshop",
            "Creative Thinking",
            "Design Skills"
        ]
    },

    {
        title: "Backend Developer",
        company: "Digital World",
        category: "development",
        location: "Remote",
        salary: "$1000 - $1500/month",
        type: "Full Time",
        experience: "2 Years",
        vacancies: 4,
        description: "Develop backend applications and manage databases.",
        requirements: [
            "Node.js",
            "Express.js",
            "MongoDB",
            "REST API"
        ]
    },

    {
        title: "Digital Marketing Assistant",
        company: "Growth Agency",
        category: "marketing",
        location: "Islamabad",
        salary: "$400 - $600/month",
        type: "Full Time",
        experience: "Fresh",
        vacancies: 5,
        description: "Manage digital campaigns and improve online brand presence.",
        requirements: [
            "Social Media Marketing",
            "SEO",
            "Content Creation",
            "Communication"
        ]
    },

    {
        title: "Project Manager",
        company: "Future Tech",
        category: "management",
        location: "Karachi",
        salary: "$1200 - $1800/month",
        type: "Full Time",
        experience: "3 Years",
        vacancies: 2,
        description: "Manage projects and coordinate development teams.",
        requirements: [
            "Leadership",
            "Project Planning",
            "Team Management",
            "Communication"
        ]
    },

    {
        title: "UI/UX Designer",
        company: "Pixel Studio",
        category: "design",
        location: "Remote",
        salary: "$700 - $1000/month",
        type: "Part Time",
        experience: "1 Year",
        vacancies: 3,
        description: "Create attractive user interfaces and improve user experiences.",
        requirements: [
            "Figma",
            "Wireframing",
            "UI Design",
            "UX Principles"
        ]
    }

];


async function insertJobs() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected!");

        // Avoid inserting duplicates on every run.
        const existingJobs = await Job.countDocuments();

        if (existingJobs > 0) {

            console.log(
                "Jobs already exist. No sample jobs inserted."
            );

        } else {

            await Job.insertMany(sampleJobs);

            console.log(
                "Six sample jobs inserted successfully!"
            );

        }

    } catch (error) {

        console.log("Seed Error:", error.message);

    } finally {

        await mongoose.disconnect();

        console.log("Database connection closed.");

    }

}

insertJobs();
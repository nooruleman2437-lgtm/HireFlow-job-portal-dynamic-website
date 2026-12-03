// Available job vacancies

const jobs = [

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
            "HTML, CSS and JavaScript",
            "Responsive web design",
            "Basic React knowledge",
            "Problem solving skills"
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
        description: "Create creative designs, social media posts and branding materials.",
        requirements: [
            "Canva or Photoshop",
            "Creative thinking",
            "Graphic design experience",
            "Portfolio"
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
        description: "Develop server-side applications and manage databases.",
        requirements: [
            "Node.js and Express",
            "MongoDB knowledge",
            "REST API development",
            "JavaScript"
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
            "Social media management",
            "Content creation",
            "Basic SEO",
            "Communication skills"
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
        description: "Manage projects, coordinate teams and monitor project progress.",
        requirements: [
            "Leadership skills",
            "Project planning",
            "Team management",
            "Communication skills"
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
        description: "Design attractive user interfaces and improve user experiences.",
        requirements: [
            "Figma knowledge",
            "UI/UX principles",
            "Wireframing",
            "Creative skills"
        ]
    }

];


// Display all jobs

const jobsContainer = document.getElementById("jobsContainer");
const noJobs = document.getElementById("noJobs");

function displayJobs(jobList) {

    jobsContainer.innerHTML = "";

    if (jobList.length === 0) {

        noJobs.hidden = false;
        return;

    }

    noJobs.hidden = true;

    jobList.forEach((job, index) => {

        const card = document.createElement("div");

        card.className = "vacancy-card";

        const requirements = job.requirements
            .map(item => `<li>${item}</li>`)
            .join("");

        card.innerHTML = `

            <div class="vacancy-header">

                <div class="job-icon">
                    <i class="fas fa-briefcase"></i>
                </div>

                <span class="job-type">${job.type}</span>

            </div>

            <h2>${job.title}</h2>

            <p class="company-name">
                <i class="fas fa-building"></i>
                ${job.company}
            </p>

            <p class="job-description">
                ${job.description}
            </p>

            <div class="vacancy-details">

                <span>
                    <i class="fas fa-location-dot"></i>
                    ${job.location}
                </span>

                <span>
                    <i class="fas fa-money-bill"></i>
                    ${job.salary}
                </span>

                <span>
                    <i class="fas fa-user-clock"></i>
                    ${job.experience}
                </span>

                <span>
                    <i class="fas fa-users"></i>
                    ${job.vacancies} Vacancies
                </span>

            </div>

            <h4>Job Requirements</h4>

            <ul class="requirements">
                ${requirements}
            </ul>

            <button class="apply-btn"
                onclick="applyForJob(${index})">

                Apply Now <i class="fas fa-arrow-right"></i>

            </button>

        `;

        jobsContainer.appendChild(card);

    });

}


// Search and filter

function searchJobs() {

    const searchValue = document
        .getElementById("jobSearch")
        .value.toLowerCase();

    const categoryValue = document
        .getElementById("categoryFilter")
        .value;

    const filteredJobs = jobs.filter(job => {

        const matchesSearch =
            job.title.toLowerCase().includes(searchValue) ||
            job.company.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            job.category === categoryValue;

        return matchesSearch && matchesCategory;

    });

    displayJobs(filteredJobs);

}


document.getElementById("searchBtn")
    .addEventListener("click", searchJobs);

document.getElementById("jobSearch")
    .addEventListener("input", searchJobs);

document.getElementById("categoryFilter")
    .addEventListener("change", searchJobs);


// Apply button

function applyForJob(index) {

    const selectedJob = jobs[index];

    alert(
        "You selected: " + selectedJob.title +
        "\nCompany: " + selectedJob.company +
        "\n\nPlease contact the company to submit your application."
    );

}


// Show jobs when page loads

displayJobs(jobs);

document.addEventListener("DOMContentLoaded", function () {

    const jobSearch = document.getElementById("jobSearch");
    const locationSearch = document.getElementById("locationSearch");
    const searchForm = document.getElementById("searchForm");

    const jobCards = document.querySelectorAll(".job-item");
    const categoryCards = document.querySelectorAll(".category-card");
    const popularTags = document.querySelectorAll(".popular-tag");

    const jobCount = document.getElementById("jobCount");
    const noResults = document.getElementById("noResults");

    const modal = document.getElementById("jobModal");
    const modalBody = document.getElementById("jobModalBody");

    const menuToggle = document.getElementById("menuToggle");
    const navbarNav = document.getElementById("navbarNav");

    let selectedCategory = "";


    // JOB FILTERING

    function filterJobs() {
        const keyword = jobSearch.value.toLowerCase().trim();
        const location = locationSearch.value.toLowerCase().trim();

        let visible = 0;

        jobCards.forEach(function (card) {
            const title = card.dataset.title.toLowerCase();
            const company = card.dataset.company.toLowerCase();
            const city = card.dataset.location.toLowerCase();
            const category = card.dataset.category.toLowerCase();

            const keywordMatch =
                title.includes(keyword) ||
                company.includes(keyword) ||
                category.includes(keyword);

            const locationMatch = city.includes(location);

            const categoryMatch =
                selectedCategory === "" ||
                category === selectedCategory.toLowerCase();

            if (keywordMatch && locationMatch && categoryMatch) {
                card.style.display = "block";
                visible++;
            } else {
                card.style.display = "none";
            }
        });

        jobCount.textContent =
            visible + (visible === 1 ? " job found" : " jobs found");

        noResults.style.display = visible === 0 ? "block" : "none";
    }


    // SEARCH

    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        filterJobs();

        document.getElementById("jobs").scrollIntoView({
            behavior: "smooth"
        });
    });


    // CATEGORY FILTER

    categoryCards.forEach(function (card) {
        card.addEventListener("click", function () {

            const category = card.dataset.category;

            selectedCategory =
                selectedCategory === category ? "" : category;

            categoryCards.forEach(function (item) {
                item.classList.remove("selected");
            });

            if (selectedCategory) {
                card.classList.add("selected");
            }

            jobSearch.value = "";
            locationSearch.value = "";

            filterJobs();

            document.getElementById("jobs").scrollIntoView({
                behavior: "smooth"
            });
        });
    });


    // TRENDING SEARCHES

    popularTags.forEach(function (tag) {
        tag.addEventListener("click", function () {

            jobSearch.value = tag.dataset.search;
            locationSearch.value = "";
            selectedCategory = "";

            categoryCards.forEach(function (card) {
                card.classList.remove("selected");
            });

            filterJobs();

            document.getElementById("jobs").scrollIntoView({
                behavior: "smooth"
            });
        });
    });


    // RESET FILTERS

    function resetFilters() {
        jobSearch.value = "";
        locationSearch.value = "";
        selectedCategory = "";

        categoryCards.forEach(function (card) {
            card.classList.remove("selected");
        });

        filterJobs();
    }

    document.getElementById("clearSearch").addEventListener("click", resetFilters);
    document.getElementById("resetFilters").addEventListener("click", resetFilters);



    function renderDashboardSavedJobs() {
        const list = document.getElementById("savedJobsList");
        const metric = document.getElementById("savedJobMetric");
        if (!list || !metric) return;
        const savedCards = Array.from(jobCards).filter(function (card) {
            return savedJobs.includes(card.dataset.title);
        });
        metric.textContent = savedCards.length;
        if (!savedCards.length) {
            list.innerHTML = '<div class="saved-empty">Your shortlist is ready. <a href="#jobs">Explore featured jobs</a></div>';
            return;
        }
        list.innerHTML = savedCards.map(function (card) {
            return '<div class="saved-job-row"><span class="saved-job-mark">' + card.dataset.company.charAt(0) + '</span><div><b>' + card.dataset.title + '</b><small>' + card.dataset.company + ' &middot; ' + card.dataset.location + '</small></div><button class="saved-job-open" type="button" data-saved-title="' + card.dataset.title + '">View role</button></div>';
        }).join("");
        list.querySelectorAll(".saved-job-open").forEach(function (button) {
            button.addEventListener("click", function () {
                const card = Array.from(jobCards).find(function (item) {
                    return item.dataset.title === button.dataset.savedTitle;
                });
                if (card) card.querySelector(".details-btn").click();
            });
        });
    }

    // SAVE JOBS

    let savedJobs = [];

    try {
        savedJobs = JSON.parse(
            localStorage.getItem("careerConnectSavedJobs")
        ) || [];
    } catch (error) {
        savedJobs = [];
    }

    document.querySelectorAll(".save-btn").forEach(function (button) {

        const card = button.closest(".job-item");
        const title = card.dataset.title;

        function updateButton() {
            const isSaved = savedJobs.includes(title);
            button.classList.toggle("saved", isSaved);
            button.textContent = isSaved ? "♥" : "♡";
        }

        updateButton();

        button.addEventListener("click", function () {

            if (savedJobs.includes(title)) {
                savedJobs = savedJobs.filter(function (item) {
                    return item !== title;
                });
            } else {
                savedJobs.push(title);
            }

            localStorage.setItem(
                "careerConnectSavedJobs",
                JSON.stringify(savedJobs)
            );

            updateButton();
            renderDashboardSavedJobs();
        });
    });


    // JOB INFORMATION

    const jobInformation = {
        "Frontend Developer": {
            company: "Google",
            location: "Bangalore",
            salary: "₹8–12 LPA",
            description: "Work on modern web interfaces and create high-quality user experiences.",
            requirements: [
                "Knowledge of HTML, CSS and JavaScript",
                "Understanding of responsive design",
                "Basic knowledge of React",
                "Good problem-solving skills"
            ]
        },

        "Data Analyst": {
            company: "Microsoft",
            location: "Hyderabad",
            salary: "₹6–10 LPA",
            description: "Analyse data, discover patterns and help teams make informed decisions.",
            requirements: [
                "Knowledge of SQL",
                "Basic Python programming",
                "Understanding of Excel",
                "Knowledge of data visualisation"
            ]
        },

        "UI/UX Designer": {
            company: "Adobe",
            location: "Mumbai",
            salary: "₹5–9 LPA",
            description: "Design intuitive digital experiences and user-friendly interfaces.",
            requirements: [
                "Knowledge of UI/UX principles",
                "Understanding of design systems",
                "Familiarity with Figma",
                "Creative problem-solving skills"
            ]
        },

        "Python Developer": {
            company: "Infosys",
            location: "Pune",
            salary: "₹4–7 LPA",
            description: "Develop and maintain applications using Python and related technologies.",
            requirements: [
                "Knowledge of Python",
                "Understanding of programming concepts",
                "Basic SQL knowledge",
                "Problem-solving skills"
            ]
        },

        "Digital Marketing Executive": {
            company: "Amazon",
            location: "Mumbai",
            salary: "₹4–6 LPA",
            description: "Support digital campaigns and improve online brand visibility.",
            requirements: [
                "Knowledge of digital marketing",
                "Understanding of social media",
                "Basic analytical skills",
                "Good communication skills"
            ]
        },

        "Financial Analyst": {
            company: "Deloitte",
            location: "Delhi",
            salary: "₹5–8 LPA",
            description: "Support financial analysis and prepare reports for business decisions.",
            requirements: [
                "Knowledge of financial concepts",
                "Strong Excel skills",
                "Analytical thinking",
                "Attention to detail"
            ]
        }
    };


    // JOB DETAILS MODAL

    document.querySelectorAll(".details-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const title = button.closest(".job-item").dataset.title;
            const job = jobInformation[title];

            if (!job) return;

            const requirements = job.requirements.map(function (item) {
                return `<li>${item}</li>`;
            }).join("");

            modalBody.innerHTML = `
                <span class="section-kicker">OPPORTUNITY DETAILS</span>
                <h2>${title}</h2>
                <p><strong>${job.company}</strong> · ${job.location}</p>

                <h4>Salary range</h4>
                <p>${job.salary} per annum</p>

                <h4>About this role</h4>
                <p>${job.description}</p>

                <h4>What we're looking for</h4>
                <ul>${requirements}</ul>

                <button class="modal-apply" id="demoApply">Apply Now ↗</button>
                <p class="demo-notice">Demo listing: applications are not submitted from this frontend.</p>
            `;

            modal.classList.add("active");

            document.getElementById("demoApply").addEventListener("click", function () {
                alert("This is a frontend demonstration. Application submission will be available after backend integration.");
            });
        });
    });


    // CLOSE MODAL

    document.getElementById("modalClose").addEventListener("click", function () {
        modal.classList.remove("active");
    });

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            modal.classList.remove("active");
        }
    });


    // MOBILE NAVIGATION

    menuToggle.addEventListener("click", function () {
        navbarNav.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navbarNav.classList.remove("active");
        });
    });


    renderDashboardSavedJobs()

    // INITIAL DISPLAY

    filterJobs();

});
// CareerConnect Login and Signup Interface

const authOverlay = document.getElementById("authOverlay");
const authClose = document.getElementById("authClose");
const openLogin = document.getElementById("openLogin");
const openSignup = document.getElementById("openSignup");

const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authSubmit = document.getElementById("authSubmit");

const nameField = document.getElementById("nameField");
const authName = document.getElementById("authName");

const switchAuth = document.getElementById("switchAuth");
const switchText = document.getElementById("switchText");

const googleLogin = document.getElementById("googleLogin");

let isSignup = false;

function openAuthModal(signup = false) {
    isSignup = signup;
    updateAuthModal();
    authOverlay.classList.add("active");
}

function closeAuthModal() {
    authOverlay.classList.remove("active");
}

function updateAuthModal() {
    if (isSignup) {
        authTitle.textContent = "Create Your Account";
        authSubtitle.textContent = "Join CareerConnect and discover new opportunities.";
        authSubmit.textContent = "Create Account";
        nameField.classList.remove("hidden");
        authName.required = true;
        switchText.textContent = "Already have an account?";
        switchAuth.textContent = "Login";
    } else {
        authTitle.textContent = "Welcome Back!";
        authSubtitle.textContent = "Login to continue your career journey.";
        authSubmit.textContent = "Login";
        nameField.classList.add("hidden");
        authName.required = false;
        switchText.textContent = "New to CareerConnect?";
        switchAuth.textContent = "Create an account";
    }
}

openLogin.addEventListener("click", () => openAuthModal(false));
openSignup.addEventListener("click", () => openAuthModal(true));

authClose.addEventListener("click", closeAuthModal);

authOverlay.addEventListener("click", (event) => {
    if (event.target === authOverlay) {
        closeAuthModal();
    }
});

switchAuth.addEventListener("click", () => {
    isSignup = !isSignup;
    updateAuthModal();
});

authForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("authEmail").value;
    const password = document.getElementById("authPassword").value;

    if (isSignup) {
        alert("Sign Up interface is ready! Authentication is not connected yet.");
    } else {
        alert("Login interface is ready! Authentication is not connected yet.");
    }
});

googleLogin.addEventListener("click", () => {
    alert("Google Sign-In will be available after connecting an authentication service.");
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeAuthModal();
    }
});
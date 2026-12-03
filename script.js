// Save Student Profile
const profileForm = document.getElementById("profileForm");

profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const degree = document.getElementById("degree").value;

    alert("Welcome " + name + "! Your profile is saved.");
});


// Find Career Recommendations
const careerButton = document.getElementById("careerButton");

careerButton.addEventListener("click", function() {

    const degree = document.getElementById("degree").value;
    const interests = document.getElementById("interests").value.toLowerCase();

    if (degree === "") {
        alert("Please select your degree first!");
        return;
    }

    let careers = [];

if (interests.includes("finance") || interests.includes("account")) {
    careers = ["Financial Analyst", "Accounts Executive", "Banking Associate"];
}
else if (interests.includes("marketing")) {
    careers = ["Digital Marketing Executive", "Marketing Analyst", "SEO Executive"];
}
else if (interests.includes("technology") || interests.includes("computer")) {
    careers = ["Business Analyst", "Data Analyst", "IT Support Executive"];
}
else if (interests.includes("hr") || interests.includes("human resources")) {
    careers = ["HR Executive", "Recruitment Specialist", "HR Analyst"];
}
else if (interests.includes("business")) {
    careers = ["Business Development Executive", "Business Analyst", "Project Coordinator"];
}
else if (interests.includes("design")) {
    careers = ["Graphic Designer", "UI/UX Designer", "Creative Executive"];
}
else if (interests.includes("banking")) {
    careers = ["Banking Associate", "Loan Officer", "Financial Analyst"];
}
else {
    careers = ["Business Analyst", "HR Executive", "Project Coordinator"];
}

const results = document.getElementById("careerResults");

const skills = {
    "Financial Analyst": "Excel, Accounting, Financial Analysis",
    "Accounts Executive": "Tally, GST, Accounting",
    "Banking Associate": "Communication, Banking Knowledge, Excel",
    "Digital Marketing Executive": "SEO, Social Media, Content Writing",
    "Marketing Analyst": "Market Research, Excel, Communication",
    "SEO Executive": "SEO, Keyword Research, Analytics",
    "Business Analyst": "Data Analysis, Excel, Problem Solving",
    "Data Analyst": "Excel, SQL, Data Visualisation",
    "IT Support Executive": "Computer Skills, Troubleshooting",
    "HR Executive": "Communication, Teamwork, Recruitment",
    "Recruitment Specialist": "Communication, Interviewing, Organisation",
    "HR Analyst": "Excel, Data Analysis, HR Knowledge",
    "Business Development Executive": "Communication, Sales, Negotiation",
    "Project Coordinator": "Planning, Teamwork, Time Management",
    "Graphic Designer": "Creativity, Design Software, Visual Skills",
    "UI/UX Designer": "Design, User Research, Creativity",
    "Creative Executive": "Creativity, Communication, Design"
};

results.innerHTML = `
    <h2>Your Career Suggestions</h2>
    <p>Based on your ${degree} degree:</p>
    ${careers.map(career => `
        <div class="career-card">
            <h3>${career}</h3>
            <p><strong>Skills Required:</strong> ${skills[career]}</p>
        </div>
    `).join("")}
`;
});
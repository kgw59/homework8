console.log("Hello World!");

const name = "Kelvin";
let hasDownloadedResume = false;

/* download counter */
let downloadCount = 0;

function showGreeting(name) {
    return "Hello! My name is " + name + " and welcome to my portfolio!";
}

window.onload = function () {

    const greetingElement = document.getElementById("greeting");
    greetingElement.textContent = showGreeting(name);

    const resumeButton = document.getElementById("downloadResume");

    /* counter display */
    const downloadDisplay = document.getElementById("downloadCount");

    resumeButton.addEventListener("click", function () {

        if (!hasDownloadedResume) {
            alert("Resume is being Downloaded");
            hasDownloadedResume = true;
        }

        /* increment counter */
        downloadCount++;
        if (downloadDisplay) {
            downloadDisplay.textContent = downloadCount;
        }

    });

    const deadline = new Date("2026-05-31");
    const remainingDays = daysUntilDeadline(deadline);

    console.log(remainingDays);

    const deadlineDisplay = document.getElementById("deadlineDays");

    if (deadlineDisplay) {
        deadlineDisplay.textContent = remainingDays + " days remaining";
    }

    /* skill button */
    const skillBtn = document.getElementById("addSkillBtn");
    if (skillBtn) {
        skillBtn.addEventListener("click", addSkill);
    }

    /* load dynamic content */
    loadProjects();
    loadTables();
};

function daysUntilDeadline(deadlineDate) {

    const today = new Date();

    const difference = deadlineDate - today;

    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

    return days;

}

/* skills */
function addSkill() {
    const input = document.getElementById("skillInput");
    const skill = input.value;

    if (skill === "") return;

    const container = document.getElementById("dynamicSkills");

    const col = document.createElement("div");
    col.className = "col-md-3 col-sm-6";

    col.innerHTML = `
        <div class="card text-center shadow">
            <div class="card-body">
                <h5 class="card-title">${skill}</h5>
            </div>
        </div>
    `;

    container.appendChild(col);
    input.value = "";
}

/* projects */
function loadProjects() {

    const titles = ["Security Cam", "Pi-Hole", "Media Server"];
    const descriptions = [
        "Linux-based surveillance system",
        "Home Network Ad-Blocker",
        "Self-hosted media server"
    ];
    const deadlines = [
        "2026-03-01",
        "2026-03-10",
        "2026-03-15"
    ];

    const container = document.getElementById("dynamicProjects");
    if (!container) return;

    const today = new Date();

    for (let i = 0; i < titles.length; i++) {

        const deadlineDate = new Date(deadlines[i]);

        let status = "";

        if (deadlineDate > today) {
            status = "Ongoing";
        } else if (deadlineDate < today) {
            status = "Completed";
        } else {
            status = "Due Today";
        }

        const col = document.createElement("div");
        col.className = "col-md-4";

        col.innerHTML = `
            <div class="card shadow">
                <div class="card-body">
                    <h5>${titles[i]}</h5>
                    <p>${descriptions[i]}</p>
                    <p><strong>Deadline:</strong> ${deadlines[i]}</p>
                    <p><strong>Status:</strong> ${status}</p>
                </div>
            </div>
        `;

        container.appendChild(col);
    }
}

/* tables */
function loadTables() {

    const educationData = [
        ["Northern Arizona University", "Cybersecurity", "2022 - Present"],
        ["Flagstaff High School", "HS Diploma", "2018 - 2022"]
    ];

    const experienceData = [
        ["Twilight Janitorial", "Janitor", "Aug 2025 - Sep 2025"],
        ["Swire Coca-Cola", "Order Builder", "May 2025 - Aug 2025"],
        ["Walmart", "Front End", "Jan 2025 - Apr 2025"]
    ];

    createTable("educationDynamic", ["Institution", "Degree", "Years"], educationData);
    createTable("experienceDynamic", ["Company", "Position", "Duration"], experienceData);
}

function createTable(containerId, headers, data) {

    const container = document.getElementById(containerId);
    if (!container) return;

    const table = document.createElement("table");
    table.className = "table table-striped mt-3";

    const thead = document.createElement("thead");
    thead.innerHTML = `<tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr>`;

    const tbody = document.createElement("tbody");

    for (let i = 0; i < data.length; i++) {
        const row = document.createElement("tr");

        for (let j = 0; j < data[i].length; j++) {
            const cell = document.createElement("td");
            cell.textContent = data[i][j];
            row.appendChild(cell);
        }

        tbody.appendChild(row);
    }

    table.appendChild(thead);
    table.appendChild(tbody);
    container.appendChild(table);
}

// ==========================================
// DAY 20 - IPL TEAM MANAGEMENT
// ==========================================

const API_URL = "http://localhost:8080/api/teams";

let allTeams = [];

// ==========================================
// 1. LOAD TEAMS FROM DATABASE
// ==========================================

async function loadTeams() {

    const container = document.getElementById("teamsContainer");

    try {

        container.innerHTML = "<p>Loading teams...</p>";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load teams");
        }

        allTeams = await response.json();

        displayTeams(allTeams);

    } catch (error) {

        console.error("Error loading teams:", error);

        container.innerHTML = "<p>Unable to load teams. Check backend.</p>";

    }
}

// ==========================================
// 2. DISPLAY TEAMS
// ==========================================

function displayTeams(teams) {

    const container = document.getElementById("teamsContainer");

    if (teams.length === 0) {
        container.innerHTML = "<p>No teams found.</p>";
        return;
    }

    let html = "";

    teams.forEach(team => {

        html += `
            <div class="player-card">

                <h3>${team.teamName}</h3>

                <p><strong>Team ID:</strong> ${team.teamId}</p>

                <p><strong>Short Name:</strong> ${team.shortName}</p>

                <p><strong>Home City:</strong> ${team.homeCity}</p>

                <button onclick="editTeam(${team.teamId})">
                    Edit Team
                </button>

                <button onclick="deleteTeam(${team.teamId})">
                    Delete Team
                </button>

            </div>
        `;

    });

    container.innerHTML = html;

}

// ==========================================
// 3. LOAD TEAMS WHEN PAGE OPENS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    loadTeams();

});


// ==========================================
// 4. SHOW ADD TEAM FORM
// ==========================================

function showAddTeamForm() {

    const container = document.getElementById("teamFormContainer");

    container.innerHTML = `

        <div class="player-card">

            <h3>Add New IPL Team</h3>

            <input type="text" id="teamName"
                placeholder="Enter Team Name">

            <input type="text" id="shortName"
                placeholder="Enter Short Name">

            <input type="text" id="homeCity"
                placeholder="Enter Home City">

            <button onclick="addNewTeam()">
                Save Team
            </button>

            <button onclick="closeTeamForm()">
                Cancel
            </button>

        </div>

    `;
}

// ==========================================
// 5. CLOSE ADD TEAM FORM
// ==========================================

function closeTeamForm() {

    document.getElementById("teamFormContainer").innerHTML = "";

}

// ==========================================
// 6. ADD NEW TEAM
// ==========================================

async function addNewTeam() {

    const teamName = document.getElementById("teamName").value.trim();

    const shortName = document.getElementById("shortName").value.trim();

    const homeCity = document.getElementById("homeCity").value.trim();

    if (!teamName || !shortName || !homeCity) {

        alert("Please fill in all team details.");

        return;

    }

    const newTeam = {
        teamName: teamName,
        shortName: shortName,
        homeCity: homeCity
    };

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newTeam)

        });

        if (!response.ok) {
            throw new Error("Failed to add team");
        }

        alert("Team added successfully!");

        closeTeamForm();

        loadTeams();

    } catch (error) {

        console.error("Error adding team:", error);

        alert("Unable to add team. Please check backend.");

    }

}


// ==========================================
// 7. EDIT TEAM
// ==========================================

function editTeam(teamId) {

    const team = allTeams.find(t => t.teamId === teamId);

    if (!team) {
        alert("Team not found!");
        return;
    }

    const container = document.getElementById("teamFormContainer");

    container.innerHTML = `

        <div class="player-card">

            <h3>Edit IPL Team</h3>

            <input type="text"
                id="editTeamName"
                value="${team.teamName}"
                placeholder="Team Name">

            <input type="text"
                id="editShortName"
                value="${team.shortName}"
                placeholder="Short Name">

            <input type="text"
                id="editHomeCity"
                value="${team.homeCity}"
                placeholder="Home City">

            <button onclick="updateTeam(${team.teamId})">
                Save Changes
            </button>

            <button onclick="closeTeamForm()">
                Cancel
            </button>

        </div>

    `;

}

// ==========================================
// 8. UPDATE TEAM
// ==========================================

async function updateTeam(teamId) {

    const teamName = document.getElementById("editTeamName").value.trim();

    const shortName = document.getElementById("editShortName").value.trim();

    const homeCity = document.getElementById("editHomeCity").value.trim();

    if (!teamName || !shortName || !homeCity) {

        alert("Please fill in all team details.");

        return;
    }

    const updatedTeam = {
        teamName: teamName,
        shortName: shortName,
        homeCity: homeCity
    };

    try {

        const response = await fetch(`${API_URL}/${teamId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(updatedTeam)

        });

        if (!response.ok) {
            throw new Error("Failed to update team");
        }

        alert("Team updated successfully!");

        closeTeamForm();

        loadTeams();

    } catch (error) {

        console.error("Error updating team:", error);

        alert("Unable to update team.");

    }

}

// ==========================================
// 9. DELETE TEAM
// ==========================================

async function deleteTeam(teamId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this team?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${teamId}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Failed to delete team");
        }

        alert("Team deleted successfully!");

        loadTeams();

    } catch (error) {

        console.error("Error deleting team:", error);

        alert("Unable to delete team. Check whether players or matches are linked to it.");

    }

}

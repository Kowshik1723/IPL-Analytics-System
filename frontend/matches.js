
// ==========================================
// DAY 21 - IPL MATCH MANAGEMENT
// ==========================================

const API_URL = "http://localhost:8080/api/matches";
const TEAM_API_URL = "http://localhost:8080/api/teams";

let allMatches = [];
let allTeams = [];

// ==========================================
// 1. LOAD MATCHES FROM DATABASE
// ==========================================

async function loadMatches() {

    const container = document.getElementById("matchesContainer");

    try {

        container.innerHTML = "<p>Loading matches...</p>";

        const teamResponse = await fetch(TEAM_API_URL);

        if (!teamResponse.ok) {
            throw new Error("Failed to load teams");
        }

        allTeams = await teamResponse.json();

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load matches");
        }

        allMatches = await response.json();

        displayMatches(allMatches);

    } catch (error) {

        console.error("Error loading matches:", error);

        container.innerHTML =
            "<p>Unable to load matches. Check backend.</p>";
    }
}

// ==========================================
// 2. GET TEAM NAME USING TEAM ID
// ==========================================

function getTeamName(teamId) {

    const team = allTeams.find(t => t.teamId === teamId);

    return team ? team.teamName : "Unknown Team";
}

// ==========================================
// 3. CREATE TEAM DROPDOWN OPTIONS
// ==========================================

function getTeamOptions(selectedId = "") {

    let options = "";

    allTeams.forEach(team => {

        options += `
            <option value="${team.teamId}"
                ${Number(selectedId) === team.teamId ? "selected" : ""}>
                ${team.teamName}
            </option>
        `;

    });

    return options;
}

// ==========================================
// 4. DISPLAY ALL MATCHES
// ==========================================

function displayMatches(matches) {

    const container = document.getElementById("matchesContainer");

    if (matches.length === 0) {

        container.innerHTML = "<p>No matches found.</p>";

        return;
    }

    let html = "";

    matches.forEach(match => {

        html += `
            <div class="player-card">

                <h3>Match ${match.matchId}</h3>

                <p><strong>Season:</strong> ${match.season}</p>

                <p><strong>Date:</strong> ${match.matchDate}</p>

                <p><strong>Team 1:</strong>
                    ${getTeamName(match.team1Id)}
                </p>

                <p><strong>Team 2:</strong>
                    ${getTeamName(match.team2Id)}
                </p>

                <p><strong>Venue:</strong> ${match.venue}</p>

                <p><strong>Toss Winner:</strong>
                    ${getTeamName(match.tossWinnerId)}
                </p>

                <p><strong>Match Winner:</strong>
                    ${getTeamName(match.matchWinnerId)}
                </p>

                <p><strong>Player of the Match:</strong>
                    ${match.playerOfMatch}
                </p>

                <p><strong>Result:</strong> ${match.result}</p>

                <button onclick="showEditMatchForm(${match.matchId})">
                    Edit
                </button>

                <button onclick="deleteMatch(${match.matchId})">
                    Delete
                </button>

            </div>
        `;

    });

    container.innerHTML = html;
}

// ==========================================
// 5. SHOW ADD MATCH FORM
// ==========================================

function showAddMatchForm() {

    const container = document.getElementById("matchFormContainer");

    container.innerHTML = `
        <div class="player-card">

            <h3>Add New IPL Match</h3>

            <input type="number" id="season"
                placeholder="Season (e.g. 2024)">

            <input type="date" id="matchDate">

            <select id="team1Id">
                <option value="">Select Team 1</option>
                ${getTeamOptions()}
            </select>

            <select id="team2Id">
                <option value="">Select Team 2</option>
                ${getTeamOptions()}
            </select>

            <input type="text" id="venue"
                placeholder="Enter Venue">

            <select id="tossWinnerId">
                <option value="">Select Toss Winner</option>
                ${getTeamOptions()}
            </select>

            <select id="matchWinnerId">
                <option value="">Select Match Winner</option>
                ${getTeamOptions()}
            </select>

            <input type="text" id="playerOfMatch"
                placeholder="Player of the Match">

            <input type="text" id="result"
                placeholder="Match Result">

            <button onclick="addNewMatch()">Save Match</button>

            <button onclick="closeMatchForm()">Cancel</button>

        </div>
    `;
}

// ==========================================
// 6. CLOSE MATCH FORM
// ==========================================

function closeMatchForm() {

    document.getElementById("matchFormContainer").innerHTML = "";

}

// ==========================================
// 7. VALIDATE MATCH DETAILS
// ==========================================

function getMatchFormData() {

    const season = document.getElementById("season").value;
    const matchDate = document.getElementById("matchDate").value;
    const team1Id = document.getElementById("team1Id").value;
    const team2Id = document.getElementById("team2Id").value;
    const venue = document.getElementById("venue").value.trim();
    const tossWinnerId = document.getElementById("tossWinnerId").value;
    const matchWinnerId = document.getElementById("matchWinnerId").value;
    const playerOfMatch = document.getElementById("playerOfMatch").value.trim();
    const result = document.getElementById("result").value.trim();

    if (
        !season || !matchDate || !team1Id || !team2Id ||
        !venue || !tossWinnerId || !matchWinnerId ||
        !playerOfMatch || !result
    ) {

        alert("Please fill in all match details.");

        return null;
    }

    if (Number(season) < 2008) {

        alert("Please enter a valid IPL season.");

        return null;
    }

    if (team1Id === team2Id) {

        alert("Please select two different teams.");

        return null;
    }

    if (
        ![team1Id, team2Id].includes(tossWinnerId) ||
        ![team1Id, team2Id].includes(matchWinnerId)
    ) {

        alert("Toss winner and match winner must be one of the playing teams.");

        return null;
    }

    return {

        season: Number(season),
        matchDate: matchDate,
        team1Id: Number(team1Id),
        team2Id: Number(team2Id),
        venue: venue,
        tossWinnerId: Number(tossWinnerId),
        matchWinnerId: Number(matchWinnerId),
        playerOfMatch: playerOfMatch,
        result: result

    };
}

// ==========================================
// 8. ADD NEW MATCH
// ==========================================

async function addNewMatch() {

    const newMatch = getMatchFormData();

    if (!newMatch) {
        return;
    }

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newMatch)

        });

        if (!response.ok) {
            throw new Error("Failed to add match");
        }

        alert("Match added successfully!");

        closeMatchForm();

        loadMatches();

    } catch (error) {

        console.error("Error adding match:", error);

        alert("Unable to add match. Please check backend.");

    }
}

// ==========================================
// 9. SHOW EDIT MATCH FORM
// ==========================================

function showEditMatchForm(matchId) {

    const match = allMatches.find(m => m.matchId === matchId);

    if (!match) {

        alert("Match not found.");

        return;
    }

    const container = document.getElementById("matchFormContainer");

    container.innerHTML = `
        <div class="player-card">

            <h3>Edit IPL Match ${match.matchId}</h3>

            <input type="number" id="season"
                value="${match.season}">

            <input type="date" id="matchDate"
                value="${match.matchDate}">

            <select id="team1Id">
                <option value="">Select Team 1</option>
                ${getTeamOptions(match.team1Id)}
            </select>

            <select id="team2Id">
                <option value="">Select Team 2</option>
                ${getTeamOptions(match.team2Id)}
            </select>

            <input type="text" id="venue"
                value="${match.venue}" placeholder="Enter Venue">

            <select id="tossWinnerId">
                <option value="">Select Toss Winner</option>
                ${getTeamOptions(match.tossWinnerId)}
            </select>

            <select id="matchWinnerId">
                <option value="">Select Match Winner</option>
                ${getTeamOptions(match.matchWinnerId)}
            </select>

            <input type="text" id="playerOfMatch"
                value="${match.playerOfMatch}">

            <input type="text" id="result"
                value="${match.result}">

            <button onclick="updateMatch(${match.matchId})">
                Update Match
            </button>

            <button onclick="closeMatchForm()">Cancel</button>

        </div>
    `;

    container.scrollIntoView({ behavior: "smooth" });
}

// ==========================================
// 10. UPDATE MATCH
// ==========================================

async function updateMatch(matchId) {

    const updatedMatch = getMatchFormData();

    if (!updatedMatch) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${matchId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(updatedMatch)

        });

        if (!response.ok) {
            throw new Error("Failed to update match");
        }

        alert("Match updated successfully!");

        closeMatchForm();

        loadMatches();

    } catch (error) {

        console.error("Error updating match:", error);

        alert("Unable to update match. Please check backend.");

    }
}

// ==========================================
// 11. DELETE MATCH
// ==========================================

async function deleteMatch(matchId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete Match " + matchId + "?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${matchId}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Failed to delete match");
        }

        alert("Match deleted successfully!");

        closeMatchForm();

        loadMatches();

    } catch (error) {

        console.error("Error deleting match:", error);

        alert("Unable to delete match. Please check backend.");

    }
}

// ==========================================
// 12. LOAD MATCHES WHEN PAGE OPENS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    loadMatches();

});

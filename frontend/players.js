
// ==========================================
// IPL ANALYTICS SYSTEM
// DAY 19 - COMPLETE PLAYER MANAGEMENT
// ==========================================

const API_URL = "http://localhost:8080/api/players";

let allPlayers = [];

// ==========================================
// COMMON HELPERS
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function getTeamsHTML(selectedTeamId = "") {

    const teams = [
        [1, "Chennai Super Kings"],
        [2, "Mumbai Indians"],
        [3, "Royal Challengers Bengaluru"],
        [4, "Kolkata Knight Riders"],
        [5, "Sunrisers Hyderabad"],
        [6, "Rajasthan Royals"],
        [7, "Delhi Capitals"],
        [8, "Punjab Kings"],
        [9, "Gujarat Titans"],
        [10, "Lucknow Super Giants"]
    ];

    return `
        <option value="">Select Team</option>
        ${teams.map(team => `
            <option value="${team[0]}"
                ${Number(selectedTeamId) === team[0] ? "selected" : ""}>
                ${team[1]}
            </option>
        `).join("")}
    `;
}

function getRolesHTML(selectedRole = "") {

    const roles = [
        "Batsman",
        "Bowler",
        "All-rounder",
        "Wicketkeeper"
    ];

    return `
        <option value="">Select Role</option>
        ${roles.map(role => `
            <option value="${role}"
                ${selectedRole === role ? "selected" : ""}>
                ${role}
            </option>
        `).join("")}
    `;
}

function validateAge(ageValue) {

    if (ageValue === "") {
        return true;
    }

    const age = Number(ageValue);

    return Number.isInteger(age) && age >= 1 && age <= 100;
}

// ==========================================
// 1. LOAD PLAYERS FROM DATABASE
// ==========================================

async function loadPlayers() {

    const container = document.getElementById("playersContainer");

    try {

        container.innerHTML = "<p>Loading players...</p>";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch players");
        }

        allPlayers = await response.json();

        document.getElementById("totalPlayers").textContent =
            allPlayers.length;

        displayPlayers(allPlayers);

    } catch (error) {

        console.error("Players loading error:", error);

        container.innerHTML =
            "<p>Unable to load players. Please check the backend.</p>";
    }
}

// ==========================================
// 2. DISPLAY PLAYER CARDS
// ==========================================

function displayPlayers(players) {

    const container = document.getElementById("playersContainer");

    container.innerHTML = "";

    if (!players || players.length === 0) {
        container.innerHTML = "<p>No players found.</p>";
        return;
    }

    players.forEach(player => {

        const playerCard = document.createElement("div");

        playerCard.className = "player-card";

        const heading = document.createElement("h3");
        heading.textContent = player.playerName || "Unknown Player";

        const role = document.createElement("p");
        role.innerHTML = "<strong>Role:</strong> ";
        role.append(player.role || "Not available");

        const nationality = document.createElement("p");
        nationality.innerHTML = "<strong>Nationality:</strong> ";
        nationality.append(player.nationality || "Not available");

        const team = document.createElement("p");
        team.innerHTML = "<strong>Team:</strong> ";
        team.append(
            player.team ? player.team.teamName : "Not available"
        );

        const detailsButton = document.createElement("button");
        detailsButton.textContent = "View Details";
        detailsButton.addEventListener("click", () => {
            viewPlayerDetails(player.playerId);
        });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit Player";
        editButton.addEventListener("click", () => {
            editPlayer(player.playerId);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Player";
        deleteButton.addEventListener("click", () => {
            deletePlayer(player.playerId);
        });

        playerCard.append(
            heading,
            role,
            nationality,
            team,
            detailsButton,
            editButton,
            deleteButton
        );

        container.appendChild(playerCard);
    });
}

// ==========================================
// 3. SEARCH AND FILTER PLAYERS
// ==========================================

function filterPlayers() {

    const searchText =
        document.getElementById("playerSearch").value.toLowerCase();

    const selectedTeam =
        document.getElementById("teamFilter").value;

    const selectedRole =
        document.getElementById("roleFilter").value;

    const filteredPlayers = allPlayers.filter(player => {

        const matchesName =
            (player.playerName || "")
                .toLowerCase()
                .includes(searchText);

        const matchesTeam =
            selectedTeam === "all" ||
            (player.team &&
                player.team.shortName === selectedTeam);

        const matchesRole =
            selectedRole === "all" ||
            player.role === selectedRole;

        return matchesName && matchesTeam && matchesRole;
    });

    displayPlayers(filteredPlayers);
}

// ==========================================
// 4. VIEW PLAYER DETAILS
// ==========================================

async function viewPlayerDetails(playerId) {

    const detailsContainer =
        document.getElementById("playerDetails");

    try {

        const response = await fetch(API_URL + "/" + playerId);

        if (!response.ok) {
            throw new Error("Unable to get player details");
        }

        const player = await response.json();

        detailsContainer.innerHTML = `

            <div class="player-card">

                <h2>Player Details</h2>

                <p><strong>Name:</strong>
                    ${escapeHTML(player.playerName || "Not available")}
                </p>

                <p><strong>Age:</strong>
                    ${escapeHTML(player.age ?? "Not available")}
                </p>

                <p><strong>Role:</strong>
                    ${escapeHTML(player.role || "Not available")}
                </p>

                <p><strong>Nationality:</strong>
                    ${escapeHTML(player.nationality || "Not available")}
                </p>

                <p><strong>Team:</strong>
                    ${escapeHTML(player.team?.teamName || "Not available")}
                </p>

                <button onclick="closePlayerDetails()">Close</button>

            </div>
        `;

    } catch (error) {

        console.error("Player details error:", error);

        detailsContainer.textContent =
            "Unable to load player details.";
    }
}

// ==========================================
// 5. CLOSE PLAYER DETAILS
// ==========================================

function closePlayerDetails() {

    document.getElementById("playerDetails").innerHTML = "";
}

// ==========================================
// 6. EDIT PLAYER
// ==========================================

async function editPlayer(playerId) {

    const detailsContainer =
        document.getElementById("playerDetails");

    try {

        const response = await fetch(API_URL + "/" + playerId);

        if (!response.ok) {
            throw new Error("Unable to get player details");
        }

        const player = await response.json();

        const currentTeamId =
            player.team ? player.team.teamId : "";

        detailsContainer.innerHTML = `

            <div class="player-card">

                <h2>Edit Player</h2>

                <label>Player Name</label>
                <input
                    type="text"
                    id="editName"
                    value="${escapeHTML(player.playerName || "")}"
                    placeholder="Enter player name"
                >

                <label>Age (Optional)</label>
                <input
                    type="number"
                    id="editAge"
                    min="1"
                    max="100"
                    value="${escapeHTML(player.age ?? "")}"
                    placeholder="Enter age"
                >

                <label>Role</label>
                <select id="editRole">
                    ${getRolesHTML(player.role || "")}
                </select>

                <label>Nationality</label>
                <input
                    type="text"
                    id="editNationality"
                    value="${escapeHTML(player.nationality || "")}"
                    placeholder="Enter nationality"
                >

                <label>IPL Team</label>
                <select id="editTeam">
                    ${getTeamsHTML(currentTeamId)}
                </select>

                <button onclick="savePlayer(${Number(playerId)})">
                    Save Changes
                </button>

                <button onclick="closePlayerDetails()">
                    Cancel
                </button>

            </div>
        `;

    } catch (error) {

        console.error("Edit player error:", error);

        detailsContainer.textContent =
            "Unable to open edit form.";
    }
}

// ==========================================
// 7. SAVE UPDATED PLAYER
// ==========================================

async function savePlayer(playerId) {

    const ageValue =
        document.getElementById("editAge").value;

    const teamId =
        document.getElementById("editTeam").value;

    const updatedPlayer = {

        playerName:
            document.getElementById("editName").value.trim(),

        age:
            ageValue === "" ? null : Number(ageValue),

        role:
            document.getElementById("editRole").value,

        nationality:
            document.getElementById("editNationality").value.trim(),

        team:
            teamId === "" ? null : {
                teamId: Number(teamId)
            }
    };

    // REQUIRED FIELD VALIDATION

    if (
        !updatedPlayer.playerName ||
        !updatedPlayer.role ||
        !updatedPlayer.nationality ||
        !teamId
    ) {

        alert("Please fill in all required fields and select an IPL team.");

        return;
    }

    // AGE VALIDATION

    if (!validateAge(ageValue)) {

        alert("Please enter a valid age between 1 and 100.");

        return;
    }

    try {

        const response = await fetch(API_URL + "/" + playerId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(updatedPlayer)
        });

        if (!response.ok) {

            const errorMessage = await response.text();

            throw new Error(errorMessage || "Unable to update player");
        }

        alert("Player updated successfully!");

        closePlayerDetails();

        await loadPlayers();

    } catch (error) {

        console.error("Update player error:", error);

        alert("Unable to update player. Please check the backend.");
    }
}

// ==========================================
// 8. DELETE PLAYER
// ==========================================

async function deletePlayer(playerId) {

    const confirmDelete =
        confirm("Are you sure you want to delete this player?");

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(API_URL + "/" + playerId, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete player");
        }

        alert("Player deleted successfully!");

        closePlayerDetails();

        await loadPlayers();

    } catch (error) {

        console.error("Delete player error:", error);

        alert("Unable to delete player. Please try again.");
    }
}

// ==========================================
// 9. SHOW ADD PLAYER FORM
// ==========================================

function showAddPlayerForm() {

    const formContainer =
        document.getElementById("addPlayerForm");

    formContainer.innerHTML = `

        <div class="player-card">

            <h2>Add New Player</h2>

            <label>Player Name</label>
            <input
                type="text"
                id="newPlayerName"
                placeholder="Enter player name"
            >

            <label>Age (Optional)</label>
            <input
                type="number"
                id="newPlayerAge"
                min="1"
                max="100"
                placeholder="Enter age"
            >

            <label>Role</label>
            <select id="newPlayerRole">
                ${getRolesHTML()}
            </select>

            <label>Nationality</label>
            <input
                type="text"
                id="newPlayerNationality"
                placeholder="Enter nationality"
            >

            <label>IPL Team</label>
            <select id="newPlayerTeam">
                ${getTeamsHTML()}
            </select>

            <button onclick="addNewPlayer()">
                Save Player
            </button>

            <button onclick="closeAddPlayerForm()">
                Cancel
            </button>

        </div>
    `;
}

// ==========================================
// 10. CLOSE ADD PLAYER FORM
// ==========================================

function closeAddPlayerForm() {

    document.getElementById("addPlayerForm").innerHTML = "";
}

// ==========================================
// 11. ADD NEW PLAYER TO DATABASE
// ==========================================

async function addNewPlayer() {

    const ageValue =
        document.getElementById("newPlayerAge").value;

    const teamId =
        document.getElementById("newPlayerTeam").value;

    const newPlayer = {

        playerName:
            document.getElementById("newPlayerName").value.trim(),

        age:
            ageValue === "" ? null : Number(ageValue),

        role:
            document.getElementById("newPlayerRole").value,

        nationality:
            document.getElementById("newPlayerNationality").value.trim(),

        team:
            teamId === "" ? null : {
                teamId: Number(teamId)
            }
    };

    // REQUIRED FIELD VALIDATION

    if (
        !newPlayer.playerName ||
        !newPlayer.role ||
        !newPlayer.nationality ||
        !teamId
    ) {

        alert("Please enter all required details and select an IPL team.");

        return;
    }

    // AGE VALIDATION

    if (!validateAge(ageValue)) {

        alert("Please enter a valid age between 1 and 100.");

        return;
    }

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newPlayer)
        });

        if (!response.ok) {

            const errorMessage = await response.text();

            throw new Error(errorMessage || "Unable to add player");
        }

        alert("New player added successfully!");

        closeAddPlayerForm();

        await loadPlayers();

    } catch (error) {

        console.error("Add player error:", error);

        alert("Unable to add player. Please check the backend.");
    }
}

// ==========================================
// 12. START APPLICATION
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("playerSearch")
        .addEventListener("input", filterPlayers);

    document.getElementById("teamFilter")
        .addEventListener("change", filterPlayers);

    document.getElementById("roleFilter")
        .addEventListener("change", filterPlayers);

    loadPlayers();
});

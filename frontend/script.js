
// ==========================================
// IPL ANALYTICS SYSTEM - DAY 23
// PROFESSIONAL DASHBOARD JAVASCRIPT
// ==========================================

// API URLs
const BASE_URL = "http://localhost:8080/api";

const API_URL = `${BASE_URL}/analytics/top-scorers`;
const WICKET_API_URL = `${BASE_URL}/analytics/top-wicket-takers`;
const TEAM_API_URL = `${BASE_URL}/analytics/team-performance`;

const TEAMS_URL = `${BASE_URL}/teams`;
const PLAYERS_URL = `${BASE_URL}/players`;
const MATCHES_URL = `${BASE_URL}/matches`;

const SELECTED_SEASON = 2024;

// Chart instances
let topScorersChart = null;
let wicketTakersChart = null;
let teamPerformanceChart = null;


// ==========================================
// COMMON FUNCTION - FETCH API DATA
// ==========================================

async function fetchData(url) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("API request failed: " + url);
    }

    return await response.json();
}


// ==========================================
// COMMON FUNCTION - CREATE PLAYER CARD
// ==========================================

function createCard(title, details) {

    const card = document.createElement("div");
    card.className = "player-card";

    const heading = document.createElement("h3");
    heading.textContent = title;

    card.appendChild(heading);

    details.forEach(detail => {

        const paragraph = document.createElement("p");
        paragraph.textContent = detail;

        card.appendChild(paragraph);

    });

    return card;
}


// ==========================================
// 1. TOP RUN SCORERS
// ==========================================

async function loadTopScorers() {

    const container = document.getElementById("topScorers");

    try {

        const players = await fetchData(API_URL);

        container.innerHTML = "";

        players.forEach((player, index) => {

            const card = createCard(
                `${index + 1}. ${player.playerName}`,
                [
                    `Team: ${player.teamName}`,
                    `Total Runs: ${player.totalRuns}`
                ]
            );

            container.appendChild(card);

        });

        if (players.length === 0) {
            container.textContent = "No scorer records available.";
        }

    } catch (error) {

        container.textContent = "Unable to load top scorers.";

        console.error("Top scorers error:", error);

    }
}


// ==========================================
// 2. TOP WICKET TAKERS
// ==========================================

async function loadTopWicketTakers() {

    const container = document.getElementById("topWicketTakers");

    try {

        const players = await fetchData(WICKET_API_URL);

        container.innerHTML = "";

        players.forEach((player, index) => {

            const card = createCard(
                `${index + 1}. ${player.playerName}`,
                [
                    `Team: ${player.teamName}`,
                    `Total Wickets: ${player.totalWickets}`
                ]
            );

            container.appendChild(card);

        });

        if (players.length === 0) {
            container.textContent = "No wicket records available.";
        }

    } catch (error) {

        container.textContent = "Unable to load top wicket takers.";

        console.error("Wicket takers error:", error);

    }

}


// ==========================================
// 3. TEAM PERFORMANCE
// ==========================================

async function loadTeamPerformance() {

    const container = document.getElementById("teamPerformance");

    try {

        const teams = await fetchData(TEAM_API_URL);

        container.innerHTML = "";

        teams.forEach((team, index) => {

            const card = createCard(
                `${index + 1}. ${team.teamName}`,
                [
                    `Matches Played: ${team.matchesPlayed}`,
                    `Matches Won: ${team.matchesWon}`,
                    `Matches Lost: ${team.matchesLost}`,
                    `Win Percentage: ${team.winPercentage}%`
                ]
            );

            container.appendChild(card);

        });

        if (teams.length === 0) {
            container.textContent = "No team performance records available.";
        }

    } catch (error) {

        container.textContent = "Unable to load team performance.";

        console.error("Team performance error:", error);

    }

}


// ==========================================
// COMMON FUNCTION - CREATE BAR CHART
// ==========================================

function createBarChart(canvasId, labels, values, label, color, title, maxValue = undefined) {

    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        console.error("Chart canvas not found:", canvasId);
        return null;
    }

    if (typeof Chart === "undefined") {
        console.error("Chart.js library is not available.");
        return null;
    }

    return new Chart(canvas, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [{

                label: label,

                data: values,

                backgroundColor: color,

                borderColor: color,

                borderWidth: 1,

                borderRadius: 7

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    labels: {
                        color: "#ffffff"
                    }

                },

                title: {

                    display: false,

                    text: title,

                    color: "#ffffff"

                }

            },

            scales: {

                x: {

                    ticks: {
                        color: "#ffffff"
                    },

                    grid: {
                        color: "#334155"
                    }

                },

                y: {

                    beginAtZero: true,

                    max: maxValue,

                    ticks: {
                        color: "#ffffff",
                        precision: 0
                    },

                    grid: {
                        color: "#334155"
                    },

                    title: {

                        display: true,

                        text: title,

                        color: "#ffffff"

                    }

                }

            }

        }

    });

}


// ==========================================
// 4. TOP RUN SCORERS CHART
// ==========================================

async function loadTopScorersChart() {

    try {

        const players = await fetchData(API_URL);

        const names = players.map(player => player.playerName);

        const runs = players.map(player => player.totalRuns);

        if (topScorersChart) {
            topScorersChart.destroy();
        }

        topScorersChart = createBarChart(
            "topScorersChart",
            names,
            runs,
            "Total Runs",
            "#38bdf8",
            "Runs Scored"
        );

    } catch (error) {

        console.error("Top scorers chart error:", error);

    }

}


// ==========================================
// 5. TOP WICKET TAKERS CHART
// ==========================================

async function loadTopWicketTakersChart() {

    try {

        const players = await fetchData(WICKET_API_URL);

        const names = players.map(player => player.playerName);

        const wickets = players.map(player => player.totalWickets);

        if (wicketTakersChart) {
            wicketTakersChart.destroy();
        }

        wicketTakersChart = createBarChart(
            "topWicketTakersChart",
            names,
            wickets,
            "Total Wickets",
            "#4ade80",
            "Wickets Taken"
        );

    } catch (error) {

        console.error("Wicket takers chart error:", error);

    }

}


// ==========================================
// 6. TEAM PERFORMANCE CHART
// ==========================================

async function loadTeamPerformanceChart() {

    try {

        const teams = await fetchData(TEAM_API_URL);

        const names = teams.map(team => team.teamName);

        const percentages = teams.map(team => team.winPercentage);

        if (teamPerformanceChart) {
            teamPerformanceChart.destroy();
        }

        teamPerformanceChart = createBarChart(
            "teamPerformanceChart",
            names,
            percentages,
            "Win Percentage",
            "#facc15",
            "Win Percentage",
            100
        );

    } catch (error) {

        console.error("Team performance chart error:", error);

    }

}


// ==========================================
// 7. DASHBOARD STATISTICS
// ==========================================

async function loadDashboardStatistics() {

    try {

        const [teams, players, matches] = await Promise.all([

            fetchData(TEAMS_URL),

            fetchData(PLAYERS_URL),

            fetchData(MATCHES_URL)

        ]);

        // Count IPL 2024 matches only
        const ipl2024Matches = matches.filter(match =>
            Number(match.season) === SELECTED_SEASON
        );

        // Display total teams
        document.getElementById("totalTeams").textContent =
            teams.length;

        // Display total players
        document.getElementById("totalPlayers").textContent =
            players.length;

        // Display IPL 2024 matches
        document.getElementById("totalMatches").textContent =
            ipl2024Matches.length;

        console.log("Dashboard statistics loaded successfully.");

        console.log("Teams:", teams.length);
        console.log("Players:", players.length);
        console.log("IPL 2024 Matches:", ipl2024Matches.length);

    } catch (error) {

        console.error("Dashboard statistics error:", error);

        document.getElementById("totalTeams").textContent = "Error";

        document.getElementById("totalPlayers").textContent = "Error";

        document.getElementById("totalMatches").textContent = "Error";

    }

}


// ==========================================
// 8. LOAD COMPLETE DASHBOARD
// ==========================================

async function loadDashboard() {

    await Promise.all([

        loadTopScorers(),

        loadTopWicketTakers(),

        loadTeamPerformance(),

        loadTopScorersChart(),

        loadTopWicketTakersChart(),

        loadTeamPerformanceChart(),

        loadDashboardStatistics()

    ]);

    console.log("IPL Analytics Dashboard loaded.");

}


// ==========================================
// START DASHBOARD
// ==========================================

loadDashboard();

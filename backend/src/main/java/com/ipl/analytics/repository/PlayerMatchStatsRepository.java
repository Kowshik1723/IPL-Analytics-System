
package com.ipl.analytics.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.ipl.analytics.entity.PlayerMatchStats;
import com.ipl.analytics.dto.TopScorerDTO;
import com.ipl.analytics.dto.TopWicketTakerDTO;
import com.ipl.analytics.dto.TeamPerformanceDTO;

public interface PlayerMatchStatsRepository
        extends JpaRepository<PlayerMatchStats, Long> {

    @Query(value = """
        SELECT
            p.player_name AS playerName,
            t.team_name AS teamName,
            CAST(SUM(s.runs_scored) AS SIGNED) AS totalRuns
        FROM player_match_stats s
        JOIN players p
            ON s.player_id = p.player_id
        JOIN teams t
            ON p.team_id = t.team_id
        GROUP BY
            p.player_id,
            p.player_name,
            t.team_name
        ORDER BY totalRuns DESC
        LIMIT 10
        """, nativeQuery = true)
    List<TopScorerDTO> findTopScorers();

    @Query(value = """
        SELECT
            p.player_name AS playerName,
            t.team_name AS teamName,
            CAST(SUM(s.wickets_taken) AS SIGNED) AS totalWickets
        FROM player_match_stats s
        JOIN players p
            ON s.player_id = p.player_id
        JOIN teams t
            ON p.team_id = t.team_id
        GROUP BY
            p.player_id,
            p.player_name,
            t.team_name
        ORDER BY totalWickets DESC
        LIMIT 10
        """, nativeQuery = true)
    List<TopWicketTakerDTO> findTopWicketTakers();

    @Query(value = """
        SELECT
            t.team_name AS teamName,

            COUNT(DISTINCT m.match_id) AS matchesPlayed,

            COUNT(DISTINCT CASE
                WHEN m.match_winner_id = t.team_id
                THEN m.match_id
            END) AS matchesWon,

            COUNT(DISTINCT CASE
                WHEN m.match_winner_id IS NOT NULL
                AND m.match_winner_id <> t.team_id
                THEN m.match_id
            END) AS matchesLost,

            CAST(
                COALESCE(
                    COUNT(DISTINCT CASE
                        WHEN m.match_winner_id = t.team_id
                        THEN m.match_id
                    END) * 100.0 /
                    NULLIF(COUNT(DISTINCT m.match_id), 0),
                    0
                ) AS DECIMAL(5,2)
            ) AS winPercentage

        FROM teams t

        LEFT JOIN matches m
            ON t.team_id = m.team1_id
            OR t.team_id = m.team2_id

        GROUP BY
            t.team_id,
            t.team_name

        ORDER BY winPercentage DESC
        """, nativeQuery = true)
    List<TeamPerformanceDTO> findTeamPerformance();
}

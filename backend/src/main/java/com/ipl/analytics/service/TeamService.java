
package com.ipl.analytics.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ipl.analytics.entity.Team;
import com.ipl.analytics.repository.TeamRepository;

@Service
public class TeamService {

    private final TeamRepository teamRepository;

    public TeamService(TeamRepository teamRepository) {
        this.teamRepository = teamRepository;
    }

    // GET - Retrieve all teams
    public List<Team> getAllTeams() {
        return teamRepository.findAll();
    }

    // POST - Add a new team
    public Team saveTeam(Team team) {
        return teamRepository.save(team);
    }

    // PUT - Update an existing team
    public Team updateTeam(Integer teamId, Team updatedTeam) {

        Team existingTeam = teamRepository.findById(teamId)
                .orElseThrow(() -> new RuntimeException("Team not found"));

        existingTeam.setTeamName(updatedTeam.getTeamName());
        existingTeam.setShortName(updatedTeam.getShortName());
        existingTeam.setHomeCity(updatedTeam.getHomeCity());

        return teamRepository.save(existingTeam);
    }

    // DELETE - Remove a team
    public void deleteTeam(Integer teamId) {
        teamRepository.deleteById(teamId);
    }
}

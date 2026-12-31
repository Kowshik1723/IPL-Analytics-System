
package com.ipl.analytics.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipl.analytics.entity.Team;
import com.ipl.analytics.service.TeamService;

@RestController
@RequestMapping("/api/teams")
public class HelloController {

    private final TeamService teamService;

    public HelloController(TeamService teamService) {
        this.teamService = teamService;
    }

    // GET - Retrieve all teams
    @GetMapping
    public List<Team> getAllTeams() {
        return teamService.getAllTeams();
    }

    // POST - Add a new team
    @PostMapping
    public Team addTeam(@RequestBody Team team) {
        return teamService.saveTeam(team);
    }

    // PUT - Update an existing team
    @PutMapping("/{teamId}")
    public Team updateTeam(
            @PathVariable Integer teamId,
            @RequestBody Team team) {

        return teamService.updateTeam(teamId, team);
    }

    // DELETE - Delete an existing team
    @DeleteMapping("/{teamId}")
    public String deleteTeam(@PathVariable Integer teamId) {

        teamService.deleteTeam(teamId);

        return "Team deleted successfully!";
    }
}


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

import com.ipl.analytics.entity.Match;
import com.ipl.analytics.service.MatchService;

@RestController
@RequestMapping("/api/matches")
public class MatchController {

    private final MatchService matchService;

    public MatchController(MatchService matchService) {
        this.matchService = matchService;
    }

    // GET - Retrieve all matches
    @GetMapping
    public List<Match> getAllMatches() {
        return matchService.getAllMatches();
    }

    // GET - Retrieve one match by ID
    @GetMapping("/{matchId}")
    public Match getMatchById(@PathVariable Integer matchId) {
        return matchService.getMatchById(matchId);
    }

    // POST - Add a new match
    @PostMapping
    public Match addMatch(@RequestBody Match match) {
        return matchService.saveMatch(match);
    }

    // PUT - Update an existing match
    @PutMapping("/{matchId}")
    public Match updateMatch(
            @PathVariable Integer matchId,
            @RequestBody Match match) {
        return matchService.updateMatch(matchId, match);
    }

    // DELETE - Delete a match
    @DeleteMapping("/{matchId}")
    public String deleteMatch(@PathVariable Integer matchId) {
        matchService.deleteMatch(matchId);
        return "Match deleted successfully!";
    }
}

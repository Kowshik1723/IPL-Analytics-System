
package com.ipl.analytics.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ipl.analytics.entity.Match;
import com.ipl.analytics.repository.MatchRepository;

@Service
public class MatchService {

    private final MatchRepository matchRepository;

    public MatchService(MatchRepository matchRepository) {
        this.matchRepository = matchRepository;
    }

    // GET - Retrieve all matches
    public List<Match> getAllMatches() {
        return matchRepository.findAll();
    }

    // GET - Retrieve one match by ID
    public Match getMatchById(Integer matchId) {
        return matchRepository.findById(matchId)
                .orElseThrow(() -> new RuntimeException("Match not found"));
    }

    // POST - Add a new match
    public Match saveMatch(Match match) {
        return matchRepository.save(match);
    }

    // PUT - Update an existing match
    public Match updateMatch(Integer matchId, Match updatedMatch) {

        Match existingMatch = matchRepository.findById(matchId)
                .orElseThrow(() -> new RuntimeException("Match not found"));

        existingMatch.setSeason(updatedMatch.getSeason());
        existingMatch.setMatchDate(updatedMatch.getMatchDate());
        existingMatch.setVenue(updatedMatch.getVenue());
        existingMatch.setTeam1Id(updatedMatch.getTeam1Id());
        existingMatch.setTeam2Id(updatedMatch.getTeam2Id());
        existingMatch.setTossWinnerId(updatedMatch.getTossWinnerId());
        existingMatch.setMatchWinnerId(updatedMatch.getMatchWinnerId());
        existingMatch.setResult(updatedMatch.getResult());
        existingMatch.setPlayerOfMatch(updatedMatch.getPlayerOfMatch());

        return matchRepository.save(existingMatch);
    }

    // DELETE - Delete a match
    public void deleteMatch(Integer matchId) {

        Match existingMatch = matchRepository.findById(matchId)
                .orElseThrow(() -> new RuntimeException("Match not found"));

        matchRepository.delete(existingMatch);
    }
}

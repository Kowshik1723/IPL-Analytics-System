
package com.ipl.analytics.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ipl.analytics.entity.Player;
import com.ipl.analytics.entity.Team;
import com.ipl.analytics.repository.PlayerRepository;
import com.ipl.analytics.repository.TeamRepository;

@Service
public class PlayerService {

    private final PlayerRepository playerRepository;
    private final TeamRepository teamRepository;

    public PlayerService(
            PlayerRepository playerRepository,
            TeamRepository teamRepository) {

        this.playerRepository = playerRepository;
        this.teamRepository = teamRepository;
    }

    // GET - Retrieve all players
    public List<Player> getAllPlayers() {

        return playerRepository.findAll();
    }

    // GET - Retrieve one player by ID
    public Player getPlayerById(Integer playerId) {

        return playerRepository.findById(playerId)
                .orElseThrow(() ->
                        new RuntimeException("Player not found"));
    }

    // POST - Add a new player
    public Player savePlayer(Player player) {

        return playerRepository.save(player);
    }

    // PUT - Update an existing player
    public Player updatePlayer(
            Integer playerId,
            Player updatedPlayer) {

        Player existingPlayer = playerRepository.findById(playerId)
                .orElseThrow(() ->
                        new RuntimeException("Player not found"));

        existingPlayer.setPlayerName(updatedPlayer.getPlayerName());

        existingPlayer.setAge(updatedPlayer.getAge());

        existingPlayer.setRole(updatedPlayer.getRole());

        existingPlayer.setNationality(updatedPlayer.getNationality());

        // UPDATE IPL TEAM
        if (updatedPlayer.getTeam() == null ||
                updatedPlayer.getTeam().getTeamId() == null) {

            throw new RuntimeException("Please select an IPL team");
        }

        Integer teamId = updatedPlayer.getTeam().getTeamId();

        Team selectedTeam = teamRepository.findById(teamId)
                .orElseThrow(() ->
                        new RuntimeException("Team not found"));

        existingPlayer.setTeam(selectedTeam);

        return playerRepository.save(existingPlayer);
    }

    // DELETE - Remove a player
    public void deletePlayer(Integer playerId) {

        Player existingPlayer = playerRepository.findById(playerId)
                .orElseThrow(() ->
                        new RuntimeException("Player not found"));

        playerRepository.delete(existingPlayer);
    }
}

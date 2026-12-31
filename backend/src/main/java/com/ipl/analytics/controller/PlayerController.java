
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

import com.ipl.analytics.entity.Player;
import com.ipl.analytics.service.PlayerService;

@RestController
@RequestMapping("/api/players")
public class PlayerController {

    private final PlayerService playerService;

    public PlayerController(PlayerService playerService) {
        this.playerService = playerService;
    }

    // GET - Retrieve all players
    @GetMapping
    public List<Player> getAllPlayers() {
        return playerService.getAllPlayers();
    }

    // GET - Retrieve one player by ID
    @GetMapping("/{playerId}")
    public Player getPlayerById(@PathVariable Integer playerId) {
        return playerService.getPlayerById(playerId);
    }

    // POST - Add a new player
    @PostMapping
    public Player addPlayer(@RequestBody Player player) {
        return playerService.savePlayer(player);
    }

    // PUT - Update an existing player
    @PutMapping("/{playerId}")
    public Player updatePlayer(
            @PathVariable Integer playerId,
            @RequestBody Player player) {
        return playerService.updatePlayer(playerId, player);
    }

    // DELETE - Delete an existing player
    @DeleteMapping("/{playerId}")
    public String deletePlayer(@PathVariable Integer playerId) {
        playerService.deletePlayer(playerId);
        return "Player deleted successfully!";
    }
}

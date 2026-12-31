
package com.ipl.analytics.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ipl.analytics.dto.TopScorerDTO;
import com.ipl.analytics.dto.TopWicketTakerDTO;
import com.ipl.analytics.dto.TeamPerformanceDTO;
import com.ipl.analytics.repository.PlayerMatchStatsRepository;

@Service
public class AnalyticsService {

    private final PlayerMatchStatsRepository playerMatchStatsRepository;

    public AnalyticsService(
            PlayerMatchStatsRepository playerMatchStatsRepository) {
        this.playerMatchStatsRepository = playerMatchStatsRepository;
    }

    public List<TopScorerDTO> getTopScorers() {
        return playerMatchStatsRepository.findTopScorers();
    }

    public List<TopWicketTakerDTO> getTopWicketTakers() {
        return playerMatchStatsRepository.findTopWicketTakers();
    }

    public List<TeamPerformanceDTO> getTeamPerformance() {
        return playerMatchStatsRepository.findTeamPerformance();
    }
}

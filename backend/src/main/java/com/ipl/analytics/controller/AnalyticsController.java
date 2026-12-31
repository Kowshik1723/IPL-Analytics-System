
package com.ipl.analytics.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipl.analytics.dto.TeamPerformanceDTO;
import com.ipl.analytics.dto.TopScorerDTO;
import com.ipl.analytics.dto.TopWicketTakerDTO;
import com.ipl.analytics.service.AnalyticsService;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "*")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    // API 1: Get Top 10 Run Scorers
    @GetMapping("/top-scorers")
    public List<TopScorerDTO> getTopScorers() {
        return analyticsService.getTopScorers();
    }

    // API 2: Get Top 10 Wicket Takers
    @GetMapping("/top-wicket-takers")
    public List<TopWicketTakerDTO> getTopWicketTakers() {
        return analyticsService.getTopWicketTakers();
    }

    // API 3: Get Team Performance
    @GetMapping("/team-performance")
    public List<TeamPerformanceDTO> getTeamPerformance() {
        return analyticsService.getTeamPerformance();
    }
}

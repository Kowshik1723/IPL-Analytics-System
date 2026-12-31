
package com.ipl.analytics.dto;

import java.math.BigDecimal;

public interface TeamPerformanceDTO {

    String getTeamName();

    Long getMatchesPlayed();

    Long getMatchesWon();

    Long getMatchesLost();

    BigDecimal getWinPercentage();
}

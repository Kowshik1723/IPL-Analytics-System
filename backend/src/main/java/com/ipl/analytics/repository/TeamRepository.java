
package com.ipl.analytics.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ipl.analytics.entity.Team;

public interface TeamRepository extends JpaRepository<Team, Integer> {

}

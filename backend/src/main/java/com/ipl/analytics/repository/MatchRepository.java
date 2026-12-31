
package com.ipl.analytics.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ipl.analytics.entity.Match;

@Repository
public interface MatchRepository extends JpaRepository<Match, Integer> {

}

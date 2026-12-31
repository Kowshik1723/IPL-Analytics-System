package com.ipl.analytics.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ipl.analytics.entity.Player;

public interface PlayerRepository extends JpaRepository<Player, Integer> {

}
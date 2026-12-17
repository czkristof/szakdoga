CREATE DATABASE  IF NOT EXISTS `valickakupa_dev` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_hungarian_ci */;
USE `valickakupa_dev`;
-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: valickakupa_dev
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Temporary view structure for view `view_team_base_stats`
--

DROP TABLE IF EXISTS `view_team_base_stats`;
/*!50001 DROP VIEW IF EXISTS `view_team_base_stats`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `view_team_base_stats` AS SELECT 
 1 AS `team_id`,
 1 AS `team`,
 1 AS `group_id`,
 1 AS `year`,
 1 AS `played`,
 1 AS `wins`,
 1 AS `draws`,
 1 AS `losses`,
 1 AS `goals_for`,
 1 AS `goals_against`,
 1 AS `goal_difference`,
 1 AS `points`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `view_standings`
--

DROP TABLE IF EXISTS `view_standings`;
/*!50001 DROP VIEW IF EXISTS `view_standings`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `view_standings` AS SELECT 
 1 AS `place`,
 1 AS `team_id`,
 1 AS `team`,
 1 AS `group_id`,
 1 AS `year`,
 1 AS `played`,
 1 AS `wins`,
 1 AS `draws`,
 1 AS `losses`,
 1 AS `goals_for`,
 1 AS `goals_against`,
 1 AS `goal_difference`,
 1 AS `points`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `view_top_scorers`
--

DROP TABLE IF EXISTS `view_top_scorers`;
/*!50001 DROP VIEW IF EXISTS `view_top_scorers`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `view_top_scorers` AS SELECT 
 1 AS `player`,
 1 AS `team`,
 1 AS `team_id`,
 1 AS `year`,
 1 AS `goals`*/;
SET character_set_client = @saved_cs_client;

--
-- Final view structure for view `view_team_base_stats`
--

/*!50001 DROP VIEW IF EXISTS `view_team_base_stats`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `view_team_base_stats` AS select `t`.`ID` AS `team_id`,`t`.`team` AS `team`,`t`.`group_id` AS `group_id`,`t`.`year` AS `year`,count(`m`.`id`) AS `played`,coalesce(sum(`m`.`won`),0) AS `wins`,coalesce(sum(`m`.`drawn`),0) AS `draws`,coalesce(sum(`m`.`lost`),0) AS `losses`,coalesce(sum(`m`.`gf`),0) AS `goals_for`,coalesce(sum(`m`.`ga`),0) AS `goals_against`,coalesce(sum(`m`.`gf`),0) - coalesce(sum(`m`.`ga`),0) AS `goal_difference`,coalesce(sum(`m`.`pts`),0) AS `points` from (`teams` `t` left join (select `matches`.`id` AS `id`,`matches`.`home_team` AS `team_id`,`matches`.`year` AS `year`,case when `matches`.`home_goals` > `matches`.`away_goals` then 1 else 0 end AS `won`,case when `matches`.`home_goals` = `matches`.`away_goals` then 1 else 0 end AS `drawn`,case when `matches`.`home_goals` < `matches`.`away_goals` then 1 else 0 end AS `lost`,`matches`.`home_goals` AS `gf`,`matches`.`away_goals` AS `ga`,case when `matches`.`home_goals` > `matches`.`away_goals` then 3 when `matches`.`home_goals` = `matches`.`away_goals` then 1 else 0 end AS `pts` from `matches` where `matches`.`stage` = 'group' and `matches`.`home_goals` is not null and `matches`.`away_goals` is not null union all select `matches`.`id` AS `id`,`matches`.`away_team` AS `team_id`,`matches`.`year` AS `year`,case when `matches`.`away_goals` > `matches`.`home_goals` then 1 else 0 end AS `won`,case when `matches`.`away_goals` = `matches`.`home_goals` then 1 else 0 end AS `drawn`,case when `matches`.`away_goals` < `matches`.`home_goals` then 1 else 0 end AS `lost`,`matches`.`away_goals` AS `gf`,`matches`.`home_goals` AS `ga`,case when `matches`.`away_goals` > `matches`.`home_goals` then 3 when `matches`.`away_goals` = `matches`.`home_goals` then 1 else 0 end AS `pts` from `matches` where `matches`.`stage` = 'group' and `matches`.`home_goals` is not null and `matches`.`away_goals` is not null) `m` on(`t`.`ID` = `m`.`team_id` and `t`.`year` = `m`.`year`)) group by `t`.`ID`,`t`.`team`,`t`.`group_id`,`t`.`year` */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `view_standings`
--

/*!50001 DROP VIEW IF EXISTS `view_standings`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `view_standings` AS select row_number() over ( partition by `a`.`year`,`a`.`group_id` order by `a`.`points` desc,coalesce(sum(case when `h2h`.`home_team` = `a`.`team_id` and `h2h`.`home_goals` > `h2h`.`away_goals` then 3 when `h2h`.`away_team` = `a`.`team_id` and `h2h`.`away_goals` > `h2h`.`home_goals` then 3 when `h2h`.`home_goals` = `h2h`.`away_goals` then 1 else 0 end),0) desc,`a`.`goal_difference` desc,`a`.`goals_for` desc,`a`.`team_id`) AS `place`,`a`.`team_id` AS `team_id`,`a`.`team` AS `team`,`a`.`group_id` AS `group_id`,`a`.`year` AS `year`,`a`.`played` AS `played`,`a`.`wins` AS `wins`,`a`.`draws` AS `draws`,`a`.`losses` AS `losses`,`a`.`goals_for` AS `goals_for`,`a`.`goals_against` AS `goals_against`,`a`.`goal_difference` AS `goal_difference`,`a`.`points` AS `points` from ((`view_team_base_stats` `a` left join `view_team_base_stats` `b` on(`a`.`year` = `b`.`year` and `a`.`group_id` = `b`.`group_id` and `a`.`team_id` <> `b`.`team_id` and `a`.`points` = `b`.`points`)) left join `matches` `h2h` on(`h2h`.`stage` = 'group' and `h2h`.`year` = `a`.`year` and `h2h`.`home_goals` is not null and (`h2h`.`home_team` = `a`.`team_id` and `h2h`.`away_team` = `b`.`team_id` or `h2h`.`home_team` = `b`.`team_id` and `h2h`.`away_team` = `a`.`team_id`))) group by `a`.`team_id`,`a`.`team`,`a`.`group_id`,`a`.`year`,`a`.`played`,`a`.`wins`,`a`.`draws`,`a`.`losses`,`a`.`goals_for`,`a`.`goals_against`,`a`.`goal_difference`,`a`.`points` order by `a`.`year` desc,`a`.`group_id`,row_number() over ( partition by `a`.`year`,`a`.`group_id` order by `a`.`points` desc,coalesce(sum(case when `h2h`.`home_team` = `a`.`team_id` and `h2h`.`home_goals` > `h2h`.`away_goals` then 3 when `h2h`.`away_team` = `a`.`team_id` and `h2h`.`away_goals` > `h2h`.`home_goals` then 3 when `h2h`.`home_goals` = `h2h`.`away_goals` then 1 else 0 end),0) desc,`a`.`goal_difference` desc,`a`.`goals_for` desc,`a`.`team_id`) */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `view_top_scorers`
--

/*!50001 DROP VIEW IF EXISTS `view_top_scorers`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `view_top_scorers` AS select `s`.`player` AS `player`,`t`.`team` AS `team`,`s`.`team_id` AS `team_id`,`s`.`year` AS `year`,sum(`s`.`goals`) AS `goals` from (`scorers` `s` join `teams` `t` on(`s`.`team_id` = `t`.`ID`)) group by `s`.`player`,`s`.`team_id`,`s`.`year`,`t`.`team` order by sum(`s`.`goals`) desc,`s`.`player` */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Dumping routines for database 'valickakupa_dev'
--
/*!50003 DROP PROCEDURE IF EXISTS `sp_admin_delete_team` */;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'NO_ZERO_IN_DATE,NO_ZERO_DATE,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `sp_admin_delete_team`(
    IN p_id INT
)
BEGIN
    -- Törli a csapatot (a CASCADE foreign key-k miatt automatikusan tisztulnak a hivatkozások)
    DELETE FROM teams WHERE ID = p_id;
    SELECT ROW_COUNT() AS affected_rows;
END ;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 DROP PROCEDURE IF EXISTS `sp_admin_reset_groups` */;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'NO_ZERO_IN_DATE,NO_ZERO_DATE,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `sp_admin_reset_groups`(
    IN p_year INT
)
BEGIN
    UPDATE teams 
    SET group_id = NULL 
    WHERE year = p_year;
END ;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 DROP PROCEDURE IF EXISTS `sp_admin_save_team` */;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'NO_ZERO_IN_DATE,NO_ZERO_DATE,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `sp_admin_save_team`(
    IN p_id INT,
    IN p_team_name VARCHAR(200),
    IN p_group_id INT,
    IN p_year INT
)
BEGIN
    IF p_id IS NULL OR p_id = 0 THEN
        INSERT INTO teams (team, group_id, year)
        VALUES (p_team_name, p_group_id, p_year);
        SELECT LAST_INSERT_ID() AS id, 'INSERTED' AS action;
    ELSE
        UPDATE teams
        SET team = p_team_name,
            group_id = p_group_id,
            year = p_year
        WHERE ID = p_id;
        SELECT p_id AS id, 'UPDATED' AS action;
    END IF;
END ;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 DROP PROCEDURE IF EXISTS `sp_admin_set_team_group` */;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'NO_ZERO_IN_DATE,NO_ZERO_DATE,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `sp_admin_set_team_group`(
    IN p_team_id INT,
    IN p_group_id INT,
    IN p_year INT
)
BEGIN
    UPDATE teams 
    SET group_id = p_group_id 
    WHERE ID = p_team_id AND year = p_year;
END ;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 DROP PROCEDURE IF EXISTS `sp_get_matches_by_year` */;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'NO_ZERO_IN_DATE,NO_ZERO_DATE,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `sp_get_matches_by_year`(IN p_year INT)
BEGIN
    -- Ha nincs év megadva, vegye a legfrissebbet
    IF p_year IS NULL THEN
        SELECT MAX(year) INTO p_year FROM matches;
    END IF;

    SELECT 
        m.id,
        m.group_id,
        CASE m.group_id
            WHEN 1 THEN 'A'
            WHEN 2 THEN 'B'
            WHEN 3 THEN 'C'
            WHEN 4 THEN 'D'
            ELSE ''
        END AS group_letter,
        m.match_number,
        m.stage,
        m.field,
        m.order_by_field,
        -- Automata idősáv számítás 08:30-tól indulva, 30 perces ablakokkal
        CASE 
            WHEN m.order_by_field IS NOT NULL AND m.order_by_field > 0 THEN
                CONCAT(
                    LPAD(FLOOR((510 + (m.order_by_field - 1) * 30) / 60), 2, '0'), ':',
                    LPAD(MOD((510 + (m.order_by_field - 1) * 30), 60), 2, '0'),
                    ' - ',
                    LPAD(FLOOR((510 + m.order_by_field * 30) / 60), 2, '0'), ':',
                    LPAD(MOD((510 + m.order_by_field * 30), 60), 2, '0')
                )
            ELSE ''
        END AS time_slot,
        -- Csapatnevek (vagy placeholder ha még nincs csapat)
        COALESCE(th.team, m.placeholder_home, 'TBD') AS team_a,
        COALESCE(ta.team, m.placeholder_away, 'TBD') AS team_b,
        m.home_team AS home_team_id,
        m.away_team AS away_team_id,
        m.home_goals AS score_a,
        m.away_goals AS score_b,
        m.home_penalties,
        m.away_penalties,
        m.status,
        m.year
    FROM matches m
    LEFT JOIN teams th ON m.home_team = th.id
    LEFT JOIN teams ta ON m.away_team = ta.id
    WHERE m.year = p_year
    ORDER BY m.field ASC, m.order_by_field ASC;
END ;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-17 20:27:11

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
-- Table structure for table `scorers`
--

DROP TABLE IF EXISTS `scorers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `scorers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `match_id` int(11) DEFAULT NULL COMMENT 'FK a meccsre, ahol a gólt szerezték',
  `player` varchar(120) NOT NULL COMMENT 'Játékos neve',
  `team_id` int(11) NOT NULL,
  `goals` int(11) NOT NULL DEFAULT 1 COMMENT 'A meccsen szerzett gólok száma',
  `year` int(11) NOT NULL DEFAULT 2025,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `match_id` (`match_id`),
  KEY `idx_scorers_player` (`player`),
  KEY `idx_scorers_team` (`team_id`),
  CONSTRAINT `scorers_ibfk_1` FOREIGN KEY (`match_id`) REFERENCES `matches` (`id`) ON DELETE CASCADE,
  CONSTRAINT `scorers_ibfk_2` FOREIGN KEY (`team_id`) REFERENCES `teams` (`ID`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `scorers`
--

LOCK TABLES `scorers` WRITE;
/*!40000 ALTER TABLE `scorers` DISABLE KEYS */;
INSERT INTO `scorers` VALUES (1,77,'asdsadsag',33,1,2027,'2026-12-11 12:00:12'),(2,81,'vcbcxbc',46,1,2027,'2026-12-11 12:00:23'),(3,81,'bcxbcxbc',46,1,2027,'2026-12-11 12:00:23'),(4,85,'asdsadsag',33,1,2027,'2026-12-11 12:00:35'),(5,85,'asdsadsaljhj',33,1,2027,'2026-12-11 12:00:35'),(6,89,'ccxyvxy',34,1,2027,'2026-12-11 12:00:43'),(7,97,'dsfdsfdsfds',41,2,2027,'2026-12-11 12:00:57'),(8,79,'fdsfdsfds',36,1,2027,'2026-12-11 12:01:22'),(9,83,'dsadds',47,2,2027,'2026-12-11 12:01:37'),(10,83,'sadsadsaf',47,1,2027,'2026-12-11 12:01:37'),(11,95,'dsadsadsa',36,2,2027,'2026-12-11 12:01:58'),(12,95,'sadsafsafdsf',47,1,2027,'2026-12-11 12:01:58'),(13,95,'dsgdgd',47,1,2027,'2026-12-11 12:01:58'),(14,99,'dsadsadsa',38,1,2027,'2026-12-11 12:02:13'),(15,99,'safcdhfhf',40,3,2027,'2026-12-11 12:02:13');
/*!40000 ALTER TABLE `scorers` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-17 20:27:09

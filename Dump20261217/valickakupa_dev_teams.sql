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
-- Table structure for table `teams`
--

DROP TABLE IF EXISTS `teams`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `teams` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `team` varchar(200) NOT NULL COMMENT 'Csapat neve',
  `group_id` tinyint(4) DEFAULT NULL COMMENT '1: A, 2: B, 3: C, 4: D csoport',
  `year` int(11) NOT NULL DEFAULT 2025,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`ID`),
  KEY `idx_teams_year_group` (`year`,`group_id`)
) ENGINE=InnoDB AUTO_INCREMENT=49 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `teams`
--

LOCK TABLES `teams` WRITE;
/*!40000 ALTER TABLE `teams` DISABLE KEYS */;
INSERT INTO `teams` VALUES (1,'Majd Jövőre',1,2025,'2026-12-01 09:47:58'),(2,'Police-Ola LSK',1,2025,'2026-12-01 09:47:58'),(3,'Malibu Beach',1,2025,'2026-12-01 09:47:58'),(4,'JägMasterek FC',1,2025,'2026-12-01 09:47:58'),(5,'Pusztamagyaród',2,2025,'2026-12-01 09:47:58'),(6,'Zalai Főnix',2,2025,'2026-12-01 09:47:58'),(7,'Totesz FC',2,2025,'2026-12-01 09:47:58'),(8,'Kokány Bt.',2,2025,'2026-12-01 09:47:58'),(9,'Kanizsa Futsal U19',3,2025,'2026-12-01 09:47:58'),(10,'Kőbányai FC',3,2025,'2026-12-01 09:47:58'),(11,'Szentpéterfölde',3,2025,'2026-12-01 09:47:58'),(12,'Verdel Brével',3,2025,'2026-12-01 09:47:58'),(13,'Bánokszentgyörgy',4,2025,'2026-12-01 09:47:58'),(14,'Raptors Zalakoamár',4,2025,'2026-12-01 09:47:58'),(15,'Esélyetek SE',4,2025,'2026-12-01 09:47:58'),(16,'Egy Gólt SE',4,2025,'2026-12-01 09:47:58'),(17,'Majd Jövőre',1,2026,'2026-12-01 10:02:15'),(18,'Police-Ola LSK',1,2026,'2026-12-01 10:02:15'),(19,'Malibu Beach',1,2026,'2026-12-01 10:02:15'),(20,'Jägermasterek FC',1,2026,'2026-12-01 10:02:15'),(21,'Pusztamagyaród',2,2026,'2026-12-01 10:02:15'),(22,'Zalai Főnix',2,2026,'2026-12-01 10:02:15'),(23,'Totesz FC',2,2026,'2026-12-01 10:02:15'),(24,'Kokány Bt.',2,2026,'2026-12-01 10:02:15'),(25,'Kanizsa Futsal U19',3,2026,'2026-12-01 10:02:15'),(26,'Kőbányai FC',3,2026,'2026-12-01 10:02:15'),(27,'Szentpéterfölde',3,2026,'2026-12-01 10:02:15'),(28,'Verdel Brével',3,2026,'2026-12-01 10:02:15'),(29,'Bánokszentgyörgy',4,2026,'2026-12-01 10:02:15'),(30,'Raptors Zalakomár',4,2026,'2026-12-01 10:02:15'),(31,'Esélyetek SE',4,2026,'2026-12-01 10:02:15'),(32,'Egy Gólt SE',4,2026,'2026-12-01 10:02:15'),(33,'majd jövőre',1,2027,'2026-12-10 09:11:40'),(34,'magyaród',1,2027,'2026-12-10 09:11:45'),(35,'bánok',4,2027,'2026-12-10 09:11:47'),(36,'kőbányai',3,2027,'2026-12-10 09:11:49'),(37,'komár',2,2027,'2026-12-10 09:11:50'),(38,'gutor',3,2027,'2026-12-10 09:11:55'),(39,'egy gól se',4,2027,'2026-12-10 09:11:59'),(40,'esélyetek se',3,2027,'2026-12-10 09:12:03'),(41,'totesz',1,2027,'2026-12-10 09:12:06'),(42,'péterfölde',4,2027,'2026-12-10 09:12:38'),(43,'borsfa',2,2027,'2026-12-10 09:12:43'),(44,'malibu',2,2027,'2026-12-10 09:13:14'),(45,'jager',4,2027,'2026-12-10 09:13:16'),(46,'verdel',1,2027,'2026-12-10 09:13:32'),(47,'nem tudom',3,2027,'2026-12-10 09:13:35'),(48,'csapatnév',2,2027,'2026-12-10 09:13:37');
/*!40000 ALTER TABLE `teams` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-17 20:27:10

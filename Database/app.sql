CREATE DATABASE  IF NOT EXISTS `app` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `app`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: app
-- ------------------------------------------------------
-- Server version	8.0.46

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
-- Table structure for table `articulos`
--

DROP TABLE IF EXISTS `articulos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `articulos` (
  `id` varchar(255) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `fecha_alta` datetime(6) DEFAULT NULL,
  `genero` varchar(255) NOT NULL,
  `marca` varchar(255) NOT NULL,
  `modelo` varchar(255) NOT NULL,
  `sku` varchar(4) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_9y4fpvx30c70wb422su36c7uh` (`sku`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `articulos`
--

LOCK TABLES `articulos` WRITE;
/*!40000 ALTER TABLE `articulos` DISABLE KEYS */;
INSERT INTO `articulos` VALUES ('3bf0290b-2bec-458e-8dee-3769444642c8','Portátil profesional 14 pulgadas','2026-08-31 09:57:23.754000','todos','ThinkPad E14','Lenovo','A001'),('41335584-ae3f-4c51-80a9-76fff338363f','Switch gestionable Gigabit','2026-08-31 09:58:30.740000','todos','Cisco','CBS350','A002');
/*!40000 ALTER TABLE `articulos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ofertas`
--

DROP TABLE IF EXISTS `ofertas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ofertas` (
  `id` varchar(255) NOT NULL,
  `fecha_creacion` datetime(6) DEFAULT NULL,
  `plazo_entrega_dias` int NOT NULL,
  `precio` double NOT NULL,
  `articulo_id` varchar(255) NOT NULL,
  `proveedor_id` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK3phpru9931ia2v6x27pp59fg4` (`articulo_id`),
  KEY `FK1ftcu5wgwr3x8mm4aa3lxf5yl` (`proveedor_id`),
  CONSTRAINT `FK1ftcu5wgwr3x8mm4aa3lxf5yl` FOREIGN KEY (`proveedor_id`) REFERENCES `proveedores` (`id`),
  CONSTRAINT `FK3phpru9931ia2v6x27pp59fg4` FOREIGN KEY (`articulo_id`) REFERENCES `articulos` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ofertas`
--

LOCK TABLES `ofertas` WRITE;
/*!40000 ALTER TABLE `ofertas` DISABLE KEYS */;
INSERT INTO `ofertas` VALUES ('32213324-bdc3-4e4c-93b7-9459dffce904','2026-08-31 10:10:49.788000',3,912.99,'41335584-ae3f-4c51-80a9-76fff338363f','30cd4d95-8266-46a7-8b31-d20b02cc6f3d'),('3c73368e-96fb-4406-a963-05c644543045','2026-08-31 10:08:14.715000',3,749.99,'3bf0290b-2bec-458e-8dee-3769444642c8','30cd4d95-8266-46a7-8b31-d20b02cc6f3d'),('858daf40-4ddd-470b-8b20-efba47488587','2026-08-31 10:05:43.670000',3,750,'3bf0290b-2bec-458e-8dee-3769444642c8','30cd4d95-8266-46a7-8b31-d20b02cc6f3d'),('bb540740-c85b-4b0e-9e19-f0b53af4db43','2026-08-31 10:07:36.603000',3,700,'3bf0290b-2bec-458e-8dee-3769444642c8','30cd4d95-8266-46a7-8b31-d20b02cc6f3d');
/*!40000 ALTER TABLE `ofertas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `proveedores`
--

DROP TABLE IF EXISTS `proveedores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `proveedores` (
  `id` varchar(255) NOT NULL,
  `cif` varchar(9) NOT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `fecha_alta` datetime(6) NOT NULL,
  `localidad` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) NOT NULL,
  `telefono` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_211q9qpcl892ceo8uryuemorb` (`cif`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `proveedores`
--

LOCK TABLES `proveedores` WRITE;
/*!40000 ALTER TABLE `proveedores` DISABLE KEYS */;
INSERT INTO `proveedores` VALUES ('30cd4d95-8266-46a7-8b31-d20b02cc6f3d','B12345678','','Proveedortest@gmail.com','2026-08-31 00:22:46.348000','Madrid','Proveedor test','');
/*!40000 ALTER TABLE `proveedores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` varchar(36) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellidos` varchar(150) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES ('6435ec25-c119-42e5-b7d0-c5492950494d','Mario','Test','mario@test.com','$2b$10$r.45IZ19B8rfptsr027Sc.WCoTS5IyWqhCz7Pc7qDqcShQ5zi3tzS');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'app'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-08-31 10:18:18

-- =====================================================
-- Datos de demostracion (catalogo ampliado + usuario demo)
-- =====================================================
SET FOREIGN_KEY_CHECKS=0;
INSERT INTO `proveedores` (id,cif,direccion,email,fecha_alta,localidad,nombre,telefono) VALUES
('1be6a225-fdb2-4f02-b120-f55d51961e09','B10000002','C/ Gran Vía 12','ventas@tecnoiberica.es','2026-09-01 10:00:00.000000','Madrid','Distribuciones TecnoIberica','+34 910 111 222'),
('cea8ad15-b3d4-4772-a85e-69d6cfede904','B10000003','Pol. Ind. Asua 4','comercial@redesnorte.es','2026-09-01 10:00:00.000000','Bilbao','Redes y Sistemas del Norte','+34 944 222 333'),
('c48b35ee-baca-489d-8b71-531fecfaf52f','B10000004','Av. del Puerto 88','info@seguridata.es','2026-09-01 10:00:00.000000','Valencia','SeguriData Soluciones','+34 960 333 444'),
('554c5b36-2223-4cae-ac7b-83d49f0674bf','B10000005','C/ Betis 23','pedidos@infosur.es','2026-09-01 10:00:00.000000','Sevilla','Mayorista InfoSur','+34 950 444 555'),
('8c3ab2e8-dc27-4627-9778-1c0a224a8795','B10000006','Pg. de Gracia 101','hello@cloudparts.eu','2026-09-01 10:00:00.000000','Barcelona','CloudParts Europe','+34 930 555 666');
INSERT INTO `articulos` (id,descripcion,fecha_alta,genero,marca,modelo,sku) VALUES
('d3529f7a-e530-448e-b37e-62251123b760','SSD NVMe PCIe 4.0 1TB','2026-09-01 10:00:00.000000','todos','Samsung','980 PRO','A003'),
('9887a314-a3e0-4d28-807a-9f25246fe04a','Monitor profesional 27'' 4K USB-C','2026-09-01 10:00:00.000000','todos','Dell','U2723QE','A004'),
('06d749fb-9d9a-4b1b-be73-bea0bc3f1b49','Router con firewall y VPN','2026-09-01 10:00:00.000000','todos','MikroTik','hEX S','A005'),
('3461edd6-c166-46c9-bec5-d267751ee2f3','Firewall de nueva generacion','2026-09-01 10:00:00.000000','todos','Fortinet','FortiGate 40F','A006'),
('93cdf5a9-6aed-47f8-a1c5-38cbfcdfd50b','Portatil empresarial 14''','2026-09-01 10:00:00.000000','todos','Dell','Latitude 5440','A007'),
('d00c8118-d4a4-48cc-bc92-49890822d786','Punto de acceso WiFi 6','2026-09-01 10:00:00.000000','todos','Ubiquiti','U6-Pro','A008'),
('f1e5d1f5-6424-4999-b1d2-f66ca2f53ebe','NAS 2 bahias para backups','2026-09-01 10:00:00.000000','todos','Synology','DS224+','A009'),
('baef2080-75df-4dd9-8381-618bb116c2de','Switch 16 puertos PoE gestionable','2026-09-01 10:00:00.000000','todos','TP-Link','TL-SG1016PE','A010'),
('8e5e9fbb-5757-4827-888e-fe9a36bebc6f','Teclado mecanico inalambrico','2026-09-01 10:00:00.000000','todos','Keychron','K8 Pro','A011'),
('3a037568-cc7b-4934-8588-2773a8a82fd1','Webcam 4K para videoconferencia','2026-09-01 10:00:00.000000','todos','Logitech','Brio 4K','A012');
INSERT INTO `ofertas` (id,fecha_creacion,plazo_entrega_dias,precio,articulo_id,proveedor_id) VALUES
('4927e5c2-b025-4d37-b213-c2c4000e93f3','2026-09-02 09:00:00.000000',3,1058.85,'3bf0290b-2bec-458e-8dee-3769444642c8','30cd4d95-8266-46a7-8b31-d20b02cc6f3d'),
('0aba035e-ae15-4737-b6e7-6486a38d2991','2026-09-02 09:00:00.000000',15,1052.14,'41335584-ae3f-4c51-80a9-76fff338363f','1be6a225-fdb2-4f02-b120-f55d51961e09'),
('6fed9b67-a74f-44d6-a758-f47f554e0b7f','2026-09-02 09:00:00.000000',2,636.94,'d3529f7a-e530-448e-b37e-62251123b760','554c5b36-2223-4cae-ac7b-83d49f0674bf'),
('61f43b86-109f-4fc7-8764-8c7d41321368','2026-09-02 09:00:00.000000',10,387.11,'9887a314-a3e0-4d28-807a-9f25246fe04a','1be6a225-fdb2-4f02-b120-f55d51961e09'),
('df53b93c-0ab7-4173-a698-02f041501863','2026-09-02 09:00:00.000000',15,342.47,'06d749fb-9d9a-4b1b-be73-bea0bc3f1b49','554c5b36-2223-4cae-ac7b-83d49f0674bf'),
('93bd86f6-92f2-47db-ad89-847466e10879','2026-09-02 09:00:00.000000',5,672.96,'3461edd6-c166-46c9-bec5-d267751ee2f3','1be6a225-fdb2-4f02-b120-f55d51961e09'),
('4ab2972a-6a49-4977-be57-e6fafe0c77b4','2026-09-02 09:00:00.000000',3,1081.63,'3461edd6-c166-46c9-bec5-d267751ee2f3','30cd4d95-8266-46a7-8b31-d20b02cc6f3d'),
('437690cc-aef8-4169-855a-30a9444909c6','2026-09-02 09:00:00.000000',3,446.79,'93cdf5a9-6aed-47f8-a1c5-38cbfcdfd50b','cea8ad15-b3d4-4772-a85e-69d6cfede904'),
('92cdee7c-14fb-45a9-b43e-0cf77a4f9981','2026-09-02 09:00:00.000000',7,214.92,'93cdf5a9-6aed-47f8-a1c5-38cbfcdfd50b','cea8ad15-b3d4-4772-a85e-69d6cfede904'),
('a6b19060-4fcb-4e2a-8d28-ab1d4d234e45','2026-09-02 09:00:00.000000',10,1198.69,'d00c8118-d4a4-48cc-bc92-49890822d786','cea8ad15-b3d4-4772-a85e-69d6cfede904'),
('eab5c3e9-5c97-40cc-ba2e-5877ddbc4144','2026-09-02 09:00:00.000000',10,1043.25,'f1e5d1f5-6424-4999-b1d2-f66ca2f53ebe','30cd4d95-8266-46a7-8b31-d20b02cc6f3d'),
('8e179890-0316-4350-9e00-3e6ab9b10cf2','2026-09-02 09:00:00.000000',7,1364.51,'f1e5d1f5-6424-4999-b1d2-f66ca2f53ebe','30cd4d95-8266-46a7-8b31-d20b02cc6f3d'),
('e78b8378-a4f3-4eae-bb5c-60c22f2d104d','2026-09-02 09:00:00.000000',15,467.0,'baef2080-75df-4dd9-8381-618bb116c2de','554c5b36-2223-4cae-ac7b-83d49f0674bf'),
('331a216c-c826-4e9e-acaf-03d917928a51','2026-09-02 09:00:00.000000',2,333.82,'8e5e9fbb-5757-4827-888e-fe9a36bebc6f','554c5b36-2223-4cae-ac7b-83d49f0674bf'),
('a2349306-1aa4-4b3b-9ad7-ae98fccb4070','2026-09-02 09:00:00.000000',5,952.87,'8e5e9fbb-5757-4827-888e-fe9a36bebc6f','30cd4d95-8266-46a7-8b31-d20b02cc6f3d'),
('e7ddb640-efb1-4964-b4f9-d0c38c054527','2026-09-02 09:00:00.000000',7,1223.76,'3a037568-cc7b-4934-8588-2773a8a82fd1','1be6a225-fdb2-4f02-b120-f55d51961e09');
INSERT INTO `usuarios` (id,nombre,apellidos,email,password) VALUES ('1cd00b02-77ac-47ff-8227-02df5b3a7eab','Demo','User','demo@demo.com','$2b$10$UNdzVd5EPqvbQkS69GLaveP08UELC2jht6XABGhPEecZAVEMEL9p6');
SET FOREIGN_KEY_CHECKS=1;

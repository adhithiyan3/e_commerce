-- MySQL dump 10.13  Distrib 8.4.9, for Linux (x86_64)
--
-- Host: localhost    Database: smart_commerce_hub
-- ------------------------------------------------------
-- Server version	8.4.9

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `activity_logs`
--

DROP TABLE IF EXISTS `activity_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `activity_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `action` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `entity_type` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `entity_id` int DEFAULT NULL,
  `details` json DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `activity_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `activity_logs`
--

LOCK TABLES `activity_logs` WRITE;
/*!40000 ALTER TABLE `activity_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `activity_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cart_items`
--

DROP TABLE IF EXISTS `cart_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cart_id` int NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int DEFAULT '1',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `cart_items_cart_id_product_id` (`cart_id`,`product_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `cart_items_ibfk_23` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `cart_items_ibfk_24` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart_items`
--

LOCK TABLES `cart_items` WRITE;
/*!40000 ALTER TABLE `cart_items` DISABLE KEYS */;
/*!40000 ALTER TABLE `cart_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carts`
--

DROP TABLE IF EXISTS `carts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `user_id` (`user_id`),
  CONSTRAINT `carts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carts`
--

LOCK TABLES `carts` WRITE;
/*!40000 ALTER TABLE `carts` DISABLE KEYS */;
INSERT INTO `carts` VALUES (1,3,'2026-06-18 06:34:01','2026-06-18 06:34:01');
/*!40000 ALTER TABLE `carts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('active','inactive') COLLATE utf8mb4_unicode_ci DEFAULT 'active',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  UNIQUE KEY `slug_2` (`slug`),
  UNIQUE KEY `slug_3` (`slug`),
  UNIQUE KEY `slug_4` (`slug`),
  UNIQUE KEY `slug_5` (`slug`),
  UNIQUE KEY `slug_6` (`slug`),
  UNIQUE KEY `slug_7` (`slug`),
  UNIQUE KEY `slug_8` (`slug`),
  UNIQUE KEY `slug_9` (`slug`),
  UNIQUE KEY `slug_10` (`slug`),
  UNIQUE KEY `slug_11` (`slug`),
  UNIQUE KEY `slug_12` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Electronics','electronics','Latest gadgets and electronic devices',NULL,'active','2026-06-18 04:10:18','2026-06-18 04:10:18'),(2,'Clothing','clothing','Fashion and apparel for all',NULL,'active','2026-06-18 04:10:18','2026-06-18 04:10:18'),(3,'Home & Garden','home-garden','Everything for your home',NULL,'active','2026-06-18 04:10:18','2026-06-18 04:10:18'),(4,'Books','books','Books for every reader',NULL,'active','2026-06-18 04:10:18','2026-06-18 04:10:18'),(5,'Sports & Outdoors','sports-outdoors','Sports equipment and outdoor gear',NULL,'active','2026-06-18 04:10:18','2026-06-18 04:10:18'),(6,'Beauty & Health','beauty-health','Beauty and health products',NULL,'active','2026-06-18 04:10:18','2026-06-18 04:10:18'),(7,'Other','other','Miscellaneous items',NULL,'active','2026-06-18 04:10:18','2026-06-18 04:10:18');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` int NOT NULL,
  `product_id` int NOT NULL,
  `product_name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `product_price` decimal(10,2) NOT NULL,
  `quantity` int DEFAULT '1',
  `subtotal` decimal(10,2) NOT NULL,
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `order_id` (`order_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `order_items_ibfk_23` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `order_items_ibfk_24` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,1,1,'Wireless Bluetooth Headphones',2999.00,1,2999.00,'2026-06-18 04:10:19'),(2,1,2,'Smart Watch Pro',5999.00,1,5999.00,'2026-06-18 04:10:19'),(3,2,7,'Slim Fit Denim Jeans',1299.00,1,1299.00,'2026-06-18 04:10:19'),(4,2,6,'Classic Cotton T-Shirt',599.00,1,599.00,'2026-06-18 04:10:19'),(5,3,12,'Indoor Plant Pot Set',899.00,1,899.00,'2026-06-18 04:10:19'),(6,3,3,'USB-C Fast Charger',1499.00,1,1499.00,'2026-06-18 04:10:19'),(7,4,19,'Atomic Habits',399.00,1,399.00,'2026-06-18 04:10:19'),(8,4,6,'Classic Cotton T-Shirt',599.00,1,599.00,'2026-06-18 04:10:19'),(9,5,8,'Casual Sneakers',1999.00,1,1999.00,'2026-06-18 04:10:19'),(10,5,13,'Kitchen Knife Set',2499.00,1,2499.00,'2026-06-18 04:10:19'),(11,6,17,'Clean Code',599.00,1,599.00,'2026-06-18 06:34:20'),(12,6,18,'The Pragmatic Programmer',699.00,1,699.00,'2026-06-18 06:34:20'),(13,7,17,'Clean Code',599.00,1,599.00,'2026-06-19 03:21:33'),(14,8,17,'Clean Code',599.00,1,599.00,'2026-06-19 04:32:29');
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `order_number` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `shipping_address` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `shipping_city` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `shipping_state` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `shipping_zip` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('pending','processing','shipped','out_for_delivery','delivered','cancelled') COLLATE utf8mb4_unicode_ci DEFAULT 'pending',
  `payment_method` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT 'cod',
  `payment_status` enum('pending','paid','failed','refunded') COLLATE utf8mb4_unicode_ci DEFAULT 'pending',
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `order_number` (`order_number`),
  UNIQUE KEY `order_number_2` (`order_number`),
  UNIQUE KEY `order_number_3` (`order_number`),
  UNIQUE KEY `order_number_4` (`order_number`),
  UNIQUE KEY `order_number_5` (`order_number`),
  UNIQUE KEY `order_number_6` (`order_number`),
  UNIQUE KEY `order_number_7` (`order_number`),
  UNIQUE KEY `order_number_8` (`order_number`),
  UNIQUE KEY `order_number_9` (`order_number`),
  UNIQUE KEY `order_number_10` (`order_number`),
  UNIQUE KEY `order_number_11` (`order_number`),
  UNIQUE KEY `order_number_12` (`order_number`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,2,'SCH-ORD-001',8997.00,'123 Main Street','Mumbai','Maharashtra','400001','delivered','cod','paid',NULL,'2026-06-18 04:10:19','2026-06-18 04:10:19'),(2,2,'SCH-ORD-002',1898.00,'123 Main Street','Mumbai','Maharashtra','400001','shipped','upi','paid',NULL,'2026-06-18 04:10:19','2026-06-18 04:10:19'),(3,2,'SCH-ORD-003',2498.00,'123 Main Street','Mumbai','Maharashtra','400001','processing','card','paid',NULL,'2026-06-18 04:10:19','2026-06-18 04:10:19'),(4,2,'SCH-ORD-004',998.00,'123 Main Street','Mumbai','Maharashtra','400001','pending','cod','pending',NULL,'2026-06-18 04:10:19','2026-06-18 04:10:19'),(5,2,'SCH-ORD-005',4498.00,'123 Main Street','Mumbai','Maharashtra','400001','processing','upi','paid',NULL,'2026-06-18 04:10:19','2026-06-18 04:10:19'),(6,3,'SCH-MQJ4K0V0-BUJ4',1298.00,'Sulur','Mettupalayam','Tamil Nadu','641402','delivered','cod','paid','','2026-06-18 06:34:20','2026-06-19 03:13:51'),(7,3,'SCH-MQKD3Y2P-MW4P',599.00,'Sulur','Mettupalayam','Tamil Nadu','641402','pending','cod','pending','','2026-06-19 03:21:33','2026-06-19 03:21:33'),(8,3,'SCH-MQKFN6BY-7XNJ',599.00,'Sulur','Mettupalayam','Tamil Nadu','641402','delivered','card','paid','','2026-06-19 04:32:29','2026-06-19 04:37:05');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_images`
--

DROP TABLE IF EXISTS `product_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_images` (
  `id` int NOT NULL AUTO_INCREMENT,
  `product_id` int NOT NULL,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_primary` tinyint(1) DEFAULT '0',
  `sort_order` int DEFAULT '0',
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `product_images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=33 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_images`
--

LOCK TABLES `product_images` WRITE;
/*!40000 ALTER TABLE `product_images` DISABLE KEYS */;
INSERT INTO `product_images` VALUES (1,1,'https://placehold.co/600x600/2563eb/white?text=Wireless%2BBluetooth',1,0,'2026-06-18 04:10:19'),(2,2,'https://placehold.co/600x600/2563eb/white?text=Smart%2BWatch',1,0,'2026-06-18 04:10:19'),(3,3,'https://placehold.co/600x600/2563eb/white?text=USB-C%2BFast',1,0,'2026-06-18 04:10:19'),(4,4,'https://placehold.co/600x600/2563eb/white?text=Portable%2BBluetooth',1,0,'2026-06-18 04:10:19'),(5,5,'https://placehold.co/600x600/2563eb/white?text=Wireless%2BKeyboard',1,0,'2026-06-18 04:10:19'),(6,6,'https://placehold.co/600x600/2563eb/white?text=Classic%2BCotton',1,0,'2026-06-18 04:10:19'),(7,7,'https://placehold.co/600x600/2563eb/white?text=Slim%2BFit',1,0,'2026-06-18 04:10:19'),(8,8,'https://placehold.co/600x600/2563eb/white?text=Casual%2BSneakers',1,0,'2026-06-18 04:10:19'),(9,9,'https://placehold.co/600x600/2563eb/white?text=Formal%2BBlazer',1,0,'2026-06-18 04:10:19'),(10,10,'https://placehold.co/600x600/2563eb/white?text=Running%2BShorts',1,0,'2026-06-18 04:10:19'),(11,11,'https://placehold.co/600x600/2563eb/white?text=LED%2BDesk',1,0,'2026-06-18 04:10:19'),(12,12,'https://placehold.co/600x600/2563eb/white?text=Indoor%2BPlant',1,0,'2026-06-18 04:10:19'),(13,13,'https://placehold.co/600x600/2563eb/white?text=Kitchen%2BKnife',1,0,'2026-06-18 04:10:19'),(14,14,'https://placehold.co/600x600/2563eb/white?text=Throw%2BPillow',1,0,'2026-06-18 04:10:19'),(15,15,'https://placehold.co/600x600/2563eb/white?text=Stainless%2BSteel',1,0,'2026-06-18 04:10:19'),(16,16,'https://placehold.co/600x600/2563eb/white?text=JavaScript%3A%2BThe',1,0,'2026-06-18 04:10:19'),(17,17,'https://placehold.co/600x600/2563eb/white?text=Clean%2BCode',1,0,'2026-06-18 04:10:19'),(18,18,'https://placehold.co/600x600/2563eb/white?text=The%2BPragmatic',1,0,'2026-06-18 04:10:19'),(19,19,'https://placehold.co/600x600/2563eb/white?text=Atomic%2BHabits',1,0,'2026-06-18 04:10:19'),(20,20,'https://placehold.co/600x600/2563eb/white?text=Sapiens',1,0,'2026-06-18 04:10:19'),(21,21,'https://placehold.co/600x600/2563eb/white?text=Yoga%2BMat',1,0,'2026-06-18 04:10:19'),(22,22,'https://placehold.co/600x600/2563eb/white?text=Resistance%2BBands',1,0,'2026-06-18 04:10:19'),(23,23,'https://placehold.co/600x600/2563eb/white?text=Cycling%2BHelmet',1,0,'2026-06-18 04:10:19'),(24,24,'https://placehold.co/600x600/2563eb/white?text=Football%2BSize',0,0,'2026-06-18 04:10:19'),(25,25,'https://placehold.co/600x600/2563eb/white?text=Skipping%2BRope',1,0,'2026-06-18 04:10:19'),(26,26,'https://placehold.co/600x600/2563eb/white?text=Face%2BSerum',1,0,'2026-06-18 04:10:19'),(27,27,'https://placehold.co/600x600/2563eb/white?text=Organic%2BShampoo',1,0,'2026-06-18 04:10:19'),(28,28,'https://placehold.co/600x600/2563eb/white?text=Sunscreen%2BSPF',1,0,'2026-06-18 04:10:19'),(29,29,'https://placehold.co/600x600/2563eb/white?text=Essential%2BOils',1,0,'2026-06-18 04:10:19'),(30,30,'https://placehold.co/600x600/2563eb/white?text=Moisturizing%2BBody',1,0,'2026-06-18 04:10:19'),(31,24,'/uploads/products/1781849245726-797698622.jpg',1,1,'2026-06-19 06:07:25'),(32,31,'/uploads/products/1781862160983-703769997.webp',1,0,'2026-06-19 09:42:40');
/*!40000 ALTER TABLE `product_images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_views`
--

DROP TABLE IF EXISTS `product_views`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_views` (
  `id` int NOT NULL AUTO_INCREMENT,
  `product_id` int NOT NULL,
  `user_id` int DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `product_id` (`product_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `product_views_ibfk_23` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `product_views_ibfk_24` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_views`
--

LOCK TABLES `product_views` WRITE;
/*!40000 ALTER TABLE `product_views` DISABLE KEYS */;
INSERT INTO `product_views` VALUES (1,24,NULL,'::1','2026-06-18 04:10:46'),(2,24,NULL,'::1','2026-06-18 04:10:53'),(3,1,3,'::1','2026-06-18 04:12:28'),(4,1,3,'::1','2026-06-18 04:13:01'),(5,24,3,'::1','2026-06-18 04:13:20'),(6,1,3,'::1','2026-06-18 04:14:58'),(7,1,3,'::1','2026-06-18 04:22:47'),(8,1,3,'::1','2026-06-18 04:22:53'),(9,26,3,'::1','2026-06-18 04:23:03'),(10,26,3,'::1','2026-06-18 04:23:11'),(11,26,3,'::1','2026-06-18 04:25:21'),(12,26,3,'::1','2026-06-18 04:25:55'),(13,17,3,'::1','2026-06-19 03:19:48'),(14,17,3,'::1','2026-06-19 03:32:41'),(15,17,3,'::1','2026-06-19 03:35:26'),(16,18,3,'::1','2026-06-19 04:12:17'),(17,18,3,'::1','2026-06-19 04:15:47'),(18,1,3,'::1','2026-06-19 04:18:05'),(19,24,3,'::1','2026-06-19 04:19:11'),(20,24,3,'::1','2026-06-19 04:19:25'),(21,24,3,'::1','2026-06-19 04:21:52'),(22,24,3,'::1','2026-06-19 04:22:03'),(23,24,3,'::1','2026-06-19 05:50:22'),(24,24,3,'::1','2026-06-19 06:07:34'),(25,24,3,'::1','2026-06-19 06:07:59'),(26,24,3,'::1','2026-06-19 09:30:35'),(27,17,3,'::1','2026-06-19 09:34:34'),(28,31,3,'::1','2026-06-19 09:43:02'),(29,26,3,'::1','2026-06-19 09:47:09'),(30,26,3,'::1','2026-06-19 10:05:32');
/*!40000 ALTER TABLE `product_views` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `category_id` int NOT NULL,
  `name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(220) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `short_description` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `compare_price` decimal(10,2) DEFAULT NULL,
  `sku` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `stock_quantity` int DEFAULT '0',
  `status` enum('active','inactive','draft') COLLATE utf8mb4_unicode_ci DEFAULT 'draft',
  `featured` tinyint(1) DEFAULT '0',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  UNIQUE KEY `slug_2` (`slug`),
  UNIQUE KEY `slug_3` (`slug`),
  UNIQUE KEY `slug_4` (`slug`),
  UNIQUE KEY `slug_5` (`slug`),
  UNIQUE KEY `slug_6` (`slug`),
  UNIQUE KEY `slug_7` (`slug`),
  UNIQUE KEY `slug_8` (`slug`),
  UNIQUE KEY `slug_9` (`slug`),
  UNIQUE KEY `slug_10` (`slug`),
  UNIQUE KEY `slug_11` (`slug`),
  UNIQUE KEY `slug_12` (`slug`),
  UNIQUE KEY `sku` (`sku`),
  UNIQUE KEY `sku_2` (`sku`),
  UNIQUE KEY `sku_3` (`sku`),
  UNIQUE KEY `sku_4` (`sku`),
  UNIQUE KEY `sku_5` (`sku`),
  UNIQUE KEY `sku_6` (`sku`),
  UNIQUE KEY `sku_7` (`sku`),
  UNIQUE KEY `sku_8` (`sku`),
  UNIQUE KEY `sku_9` (`sku`),
  UNIQUE KEY `sku_10` (`sku`),
  UNIQUE KEY `sku_11` (`sku`),
  UNIQUE KEY `sku_12` (`sku`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,1,'Wireless Bluetooth Headphones','wireless-bluetooth-headphones','Premium noise-cancelling wireless headphones with 30-hour battery life.','Premium wireless headphones',2999.00,4999.00,'ELEC-001',50,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(2,1,'Smart Watch Pro','smart-watch-pro','Feature-packed smartwatch with health monitoring and GPS.','Advanced smartwatch',5999.00,7999.00,'ELEC-002',30,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(3,1,'USB-C Fast Charger','usb-c-fast-charger','65W USB-C fast charger compatible with laptops and phones.','65W fast charger',1499.00,1999.00,'ELEC-003',100,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(4,1,'Portable Bluetooth Speaker','portable-bluetooth-speaker','Waterproof portable speaker with 360-degree sound.','Waterproof portable speaker',3499.00,4499.00,'ELEC-004',40,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(5,1,'Wireless Keyboard Mouse Combo','wireless-keyboard-mouse-combo','Ergonomic wireless keyboard and mouse set.','Wireless keyboard + mouse',1999.00,2499.00,'ELEC-005',8,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(6,2,'Classic Cotton T-Shirt','classic-cotton-tshirt','100% organic cotton t-shirt in multiple colors.','Organic cotton t-shirt',599.00,899.00,'CLO-001',200,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(7,2,'Slim Fit Denim Jeans','slim-fit-denim-jeans','Premium stretch denim jeans with modern slim fit.','Slim fit jeans',1299.00,1799.00,'CLO-002',80,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(8,2,'Casual Sneakers','casual-sneakers','Lightweight comfortable sneakers for everyday wear.','Everyday sneakers',1999.00,2999.00,'CLO-003',60,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(9,2,'Formal Blazer','formal-blazer','Elegant formal blazer for business and events.','Formal blazer',3499.00,4999.00,'CLO-004',25,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(10,2,'Running Shorts','running-shorts','Quick-dry running shorts with zip pocket.','Athletic running shorts',799.00,999.00,'CLO-005',0,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(11,3,'LED Desk Lamp','led-desk-lamp','Adjustable LED desk lamp with multiple brightness levels.','Adjustable LED lamp',1299.00,1599.00,'HOME-001',45,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(12,3,'Indoor Plant Pot Set','indoor-plant-pot-set','Set of 3 ceramic plant pots in modern design.','Ceramic pot set',899.00,1299.00,'HOME-002',35,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(13,3,'Kitchen Knife Set','kitchen-knife-set','Professional 5-piece stainless steel knife set.','5-piece knife set',2499.00,3499.00,'HOME-003',20,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(14,3,'Throw Pillow Covers','throw-pillow-covers','Set of 4 decorative cushion covers.','Decorative pillow covers',699.00,999.00,'HOME-004',90,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(15,3,'Stainless Steel Water Bottle','stainless-steel-water-bottle','Double-wall insulated 750ml water bottle.','Insulated water bottle',599.00,799.00,'HOME-005',5,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(16,4,'JavaScript: The Good Parts','javascript-the-good-parts','Classic programming book by Douglas Crockford.','JS programming book',499.00,699.00,'BOOK-001',15,'active',0,'2026-06-18 04:10:18','2026-06-18 06:44:59'),(17,4,'Clean Code','clean-code','A Handbook of Agile Software Craftsmanship by Robert C. Martin.','Software craftsmanship',599.00,899.00,'BOOK-002',20,'active',1,'2026-06-18 04:10:18','2026-06-19 04:32:29'),(18,4,'The Pragmatic Programmer','the-pragmatic-programmer','Your Journey to Mastery by David Thomas and Andrew Hunt.','Software development',699.00,999.00,'BOOK-003',20,'active',0,'2026-06-18 04:10:18','2026-06-19 03:13:37'),(19,4,'Atomic Habits','atomic-habits','An Easy & Proven Way to Build Good Habits by James Clear.','Self-improvement book',399.00,599.00,'BOOK-004',50,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(20,4,'Sapiens','sapiens','A Brief History of Humankind by Yuval Noah Harari.','History book',449.00,699.00,'BOOK-005',30,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(21,5,'Yoga Mat Premium','yoga-mat-premium','Non-slip 6mm yoga mat with carrying strap.','Non-slip yoga mat',999.00,1499.00,'SPO-001',40,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(22,5,'Resistance Bands Set','resistance-bands-set','Set of 5 resistance bands with different strength levels.','5-band fitness set',699.00,999.00,'SPO-002',60,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(23,5,'Cycling Helmet','cycling-helmet','Lightweight ventilated cycling helmet with adjustable fit.','Cycling safety helmet',1499.00,1999.00,'SPO-003',3,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(24,5,'Football Size 5','football-size-5','Official size 5 match football.','Match football',799.00,1199.00,'SPO-004',25,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(25,5,'Skipping Rope','skipping-rope','Adjustable speed skipping rope with ball bearings.','Speed jump rope',399.00,599.00,'SPO-005',70,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(26,6,'Face Serum Vitamin C','face-serum-vitamin-c','30ml Vitamin C brightening face serum.','Vitamin C serum',899.00,1299.00,'BEA-001',55,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(27,6,'Organic Shampoo','organic-shampoo','Sulfate-free organic shampoo for all hair types.','Organic shampoo',499.00,699.00,'BEA-002',80,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(28,6,'Sunscreen SPF 50','sunscreen-spf-50','Lightweight non-greasy sunscreen with SPF 50 PA+++.','SPF 50 sunscreen',599.00,799.00,'BEA-003',45,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(29,6,'Essential Oils Kit','essential-oils-kit','Set of 6 pure essential oils for aromatherapy.','6-oil aromatherapy kit',1299.00,1799.00,'BEA-004',30,'active',1,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(30,6,'Moisturizing Body Lotion','moisturizing-body-lotion','500ml body lotion with shea butter and vitamin E.','Shea butter body lotion',399.00,599.00,'BEA-005',0,'active',0,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(31,5,'football','football-1781862160944','','',500.00,800.00,'spo03',15,'active',0,'2026-06-19 09:42:40','2026-06-19 09:42:40');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `product_id` int NOT NULL,
  `rating` int NOT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `images` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`),
  UNIQUE KEY `reviews_user_id_product_id` (`user_id`,`product_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `reviews_ibfk_23` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `reviews_ibfk_24` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
INSERT INTO `reviews` VALUES (1,3,1,4,'good product','2026-06-18 04:13:01','2026-06-18 04:13:01',NULL),(2,3,26,5,'good','2026-06-18 04:23:11','2026-06-18 04:23:11',NULL),(3,3,24,5,'good','2026-06-19 04:19:25','2026-06-19 04:22:03','[]');
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci,
  `city` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `state` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `zip_code` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `role` enum('customer','admin') COLLATE utf8mb4_unicode_ci DEFAULT 'customer',
  `avatar` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('active','inactive','banned') COLLATE utf8mb4_unicode_ci DEFAULT 'active',
  `last_login` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `email_2` (`email`),
  UNIQUE KEY `email_3` (`email`),
  UNIQUE KEY `email_4` (`email`),
  UNIQUE KEY `email_5` (`email`),
  UNIQUE KEY `email_6` (`email`),
  UNIQUE KEY `email_7` (`email`),
  UNIQUE KEY `email_8` (`email`),
  UNIQUE KEY `email_9` (`email`),
  UNIQUE KEY `email_10` (`email`),
  UNIQUE KEY `email_11` (`email`),
  UNIQUE KEY `email_12` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Admin User','admin@smartcommerce.com','$2a$12$/6MXcHm/Dnj5fTkFJXF8UeBfraw/nVo.wKrjVhXLX2P4Oq23OD4Um',NULL,NULL,NULL,NULL,NULL,'admin',NULL,'active','2026-06-19 09:30:21','2026-06-18 04:10:18','2026-06-19 09:30:21'),(2,'John Doe','customer@test.com','$2a$12$aOU1fiIEKaM1xnD2UEHDje4yhqfVr6shKCH3phDgkTsBO3EeAl4tC','9876543210','123 Main Street','Mumbai','Maharashtra','400001','customer',NULL,'active',NULL,'2026-06-18 04:10:18','2026-06-18 04:10:18'),(3,'Adhithiyan M','iamadhithiyan@gmail.com','$2a$12$U9C5tmviWnWmsufIVIh7j.z7YkKkNzcY/l/ApG7s0SFfJbVcUVLwO','6369847422','Sulur','Mettupalayam','Tamil Nadu','641402','customer',NULL,'active','2026-06-19 04:06:46','2026-06-18 04:11:57','2026-06-19 04:06:46');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `wishlists`
--

DROP TABLE IF EXISTS `wishlists`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `wishlists` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `product_id` int NOT NULL,
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `wishlists_user_id_product_id` (`user_id`,`product_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `wishlists_ibfk_23` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `wishlists_ibfk_24` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wishlists`
--

LOCK TABLES `wishlists` WRITE;
/*!40000 ALTER TABLE `wishlists` DISABLE KEYS */;
INSERT INTO `wishlists` VALUES (2,3,23,'2026-06-18 06:34:06');
/*!40000 ALTER TABLE `wishlists` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-19 22:32:41

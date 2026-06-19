# Smart Commerce Hub

Smart Commerce Hub is a production-quality, full-stack eCommerce platform built for scalability, security, and premium user experience. It consists of a customer storefront, a dedicated admin control panel, and a robust RESTful API backend.

## Tech Stack

- **Backend API:** Node.js, Express.js, Sequelize (ORM), MySQL
- **Customer Storefront:** Nuxt.js 3, Pinia, Tailwind CSS, Axios
- **Admin Dashboard:** React.js, Vite, Material UI (MUI), Redux Toolkit, Chart.js

---

## Directory Structure

```
smart_ecommerce/
├── backend/            # Express.js REST API
├── customer/           # Nuxt.js 3 Storefront
├── admin/              # React.js Admin Dashboard
└── database/           # MySQL Schema & Seeds
```

---

## Installation Guide

### 1. Database Setup
Create a MySQL database and load the schema:
```sql
CREATE DATABASE e_commerce;
```
Or import the schema directly:
```bash
mysql -u root -p e_commerce < database/schema.sql
```

### 2. Backend Config & Run
Navigate to the `backend/` directory, create a `.env` file by copying the sample, and install dependencies:
```bash
cd backend
npm install
cp .env.sample .env
```
Configure your environment variables in `.env` if necessary. The default variables provided in `.env.sample` are:
```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=e_commerce
DB_USER=root
DB_PASS=your_password
JWT_SECRET=your_secret_key
```
Run database seeders:
```bash
npm run seed
```
Start the backend server in development mode:
```bash
npm run dev
```

### 3. Customer Website Config & Run
Navigate to `customer/`, install dependencies, and run:
```bash
cd customer
npm install
npm run dev
```
The website will start on [http://localhost:3000/](http://localhost:3000/).

### 4. Admin Dashboard Config & Run
Navigate to `admin/`, install dependencies, and run:
```bash
cd admin
npm install
npm run dev
```
The admin panel will start on [http://localhost:5173/](http://localhost:5173/).

---

## Features

- **Product Catalog:** Advanced searching, sorting, filtering by category and price.
- **Smart Recommendations:** Recommends cross-sell products ("People also bought") using MySQL purchase history correlation.
- **State Management:** Fully synchronized states with local persistence.
- **Visual Tracker Timeline:** Customer can see order progress from confirmation to delivery.
- **Admin Console:** Manage products, inventory, categories, adjust order statuses, and track audit trails.
- **Security:** Hashed passwords (bcryptjs), stateless JWT auth, rate limiting, and RBAC.

---

## Default Accounts
- **Admin User:** `admin@smartcommerce.com` / `Admin@123`
- **Customer User:** `customer@test.com` / `Customer@123`

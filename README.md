# 🚀 Nadeem Hub – Magento 2 + Next.js E-Commerce Store

A modern, Docker-powered e-commerce platform built with **Magento 2, Next.js, React, and Tailwind CSS**.

Nadeem Hub combines Magento's powerful e-commerce backend with a modern, responsive Next.js storefront to deliver a seamless online shopping experience.

The entire application runs locally using a single Docker Compose command.

---

## 📌 Project Overview

**Nadeem Hub** is a full-stack e-commerce application where Magento 2 handles the backend operations, including product management, pricing, inventory, shopping carts, and orders, while Next.js provides a fast and modern customer-facing storefront.

The storefront communicates with Magento through its GraphQL API, ensuring that products and other store data are dynamically synchronized.

### Key Highlights

- Magento 2.4 as the e-commerce backend
- Next.js and React-powered storefront
- Tailwind CSS for modern UI styling
- GraphQL integration for real-time product data
- Docker Compose for containerized deployment
- MariaDB for database management
- OpenSearch for product search
- Redis for caching and sessions
- phpMyAdmin for database management

---

## 🏗️ System Architecture

The application uses a multi-container Docker architecture.

```text
                 CUSTOMER
                    |
                    v
          Next.js Storefront
              Port: 3000
                    |
                 GraphQL
                    |
                    v
              Nginx Server
              Port: 8080
                    |
                    v
              PHP-FPM
              Magento 2
                    |
          +---------+---------+
          |         |         |
          v         v         v
       MariaDB  OpenSearch  Redis
       Database   Search    Cache
```

### Docker Services

| Service | Container | Image / Technology | Port |
|---|---|---|---|
| Storefront | magento_frontend | Next.js | 3000 |
| Web Server | magento_nginx | nginx:1.25 | 8080 |
| Backend | magento_php | PHP 8.3 | Internal 9000 |
| Database | magento_db | mariadb:10.6 | Internal 3306 |
| Search | magento_opensearch | opensearch:2.12.0 | Internal 9200 |
| Cache | magento_redis | redis:7-alpine | Internal 6379 |
| Database Viewer | magento_pma | phpMyAdmin:5 | 8081 |

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Frontend | Next.js, React.js |
| Styling | Tailwind CSS |
| Backend | Magento 2.4 |
| API | GraphQL |
| Runtime | PHP 8.3 |
| Database | MariaDB 10.6 |
| Search Engine | OpenSearch 2.12.0 |
| Caching | Redis 7 |
| Web Server | Nginx 1.25 |
| Containerization | Docker |
| Orchestration | Docker Compose |
| Database Management | phpMyAdmin |

---

## 📂 Project Structure

```text
nadeem-hub-store/
│
├── frontend/
│   ├── app/                 # Application pages
│   │   ├── home
│   │   ├── shop
│   │   ├── product
│   │   └── cart
│   │
│   ├── components/          # Reusable UI components
│   └── lib/
│       └── magento.ts      # Magento GraphQL client
│
├── nginx/
│   └── default.conf        # Nginx configuration
│
├── src/                    # Magento source code
│
├── Dockerfile              # PHP 8.3 and Magento extensions
├── docker-compose.yml      # Main Docker services
├── docker-compose.override.yml
├── .gitignore
└── README.md
```

---

## ⚙️ Prerequisites

Before starting, make sure you have:

- Docker installed
- Docker Compose installed
- At least 8 GB RAM (6 GB minimum)
- At least 10 GB free disk space
- A free Adobe Commerce Marketplace account

**Adobe Marketplace Access Keys:**  
https://commercemarketplace.adobe.com

Navigate to My Profile → Access Keys to generate your Public and Private Keys.

---

## 🚀 Installation & Setup

Follow these steps to run Nadeem Hub on your local machine.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Nadeem4054/nadeem-hub-store.git

cd nadeem-hub-store
```

Create the Magento source directory:

```bash
mkdir -p src
```

### Step 2: Configure Linux System

OpenSearch requires an increased virtual memory mapping limit.

Run:

```bash
sudo sysctl -w vm.max_map_count=262144
```

### Step 3: Build and Start Docker Containers

```bash
docker compose up -d --build
```

The initial build may take approximately 5–10 minutes.

Check the running containers:

```bash
docker compose ps
```

**Note:** The Magento Nginx container may stop at this stage because Magento has not been downloaded yet. This is expected.

### Step 4: Download Magento 2

Run the following command:

```bash
docker compose exec php composer create-project \
--repository-url=https://repo.magento.com/ \
magento/project-community-edition .
```

When prompted, enter your Adobe Marketplace credentials:

- Username: Public Key
- Password: Private Key

Allow Composer to store the credentials when prompted.

This process may take approximately 10–20 minutes.

### Step 5: Restart Nginx

After Magento has been downloaded, restart Nginx:

```bash
docker compose restart nginx
```

### Step 6: Install Magento

Execute the Magento installation command:

```bash
docker compose exec php bin/magento setup:install \
--base-url=http://localhost:8080/ \
--db-host=db \
--db-name=magento \
--db-user=magento \
--db-password=magento \
--search-engine=opensearch \
--opensearch-host=opensearch \
--opensearch-port=9200 \
--session-save=redis \
--session-save-redis-host=redis \
--cache-backend=redis \
--cache-backend-redis-server=redis \
--admin-firstname=Admin \
--admin-lastname=User \
--admin-email=admin@example.com \
--admin-user=admin \
--admin-password='Admin@12345' \
--backend-frontname=admin
```

The installation may take approximately 10–15 minutes.

After successful installation, you should see:

```text
[SUCCESS]: Magento installation complete.
```

### Step 7: Complete Magento Configuration

Disable two-factor authentication for local development:

```bash
docker compose exec php bin/magento module:disable \
Magento_AdminAdobeImsTwoFactorAuth Magento_TwoFactorAuth
```

Clear the Magento cache:

```bash
docker compose exec php bin/magento cache:flush
```

Rebuild the search index:

```bash
docker compose exec php bin/magento indexer:reindex
```

---

## 🌐 Access the Application

Once everything is running successfully, access the following URLs:

| Application | URL |
|---|---|
| Nadeem Hub Storefront | http://localhost:3000 |
| Magento Store | http://localhost:8080 |
| Magento Admin Panel | http://localhost:8080/admin |
| phpMyAdmin | http://localhost:8081 |

### Default Login Credentials

**Magento Admin**

| Field | Value |
|---|---|
| Username | admin |
| Password | Admin@12345 |

**Database / phpMyAdmin**

| Field | Value |
|---|---|
| Username | magento |
| Password | magento |
| Root Username | root |
| Root Password | rootpass |

⚠️ **Security Warning:** These credentials are intended for local development and testing only. Change all default credentials before deploying to a production environment.

---

## 🛍️ Adding Your First Product

You can manage products directly from the Magento Admin Panel.

Follow these steps:

1. Open http://localhost:8080/admin
2. Navigate to **Catalog → Products**.
3. Click **Add Product**.
4. Enter the product name, price, and quantity.
5. Make sure the product is enabled.
6. Set the stock status to In Stock.
7. Upload a product image under Images And Videos.
8. Optionally assign a category.
9. Click Save.

Your product will automatically become available through the storefront.

Visit:

http://localhost:3000/shop

**If your product does not appear**, rebuild the index and clear the cache:

```bash
docker compose exec php bin/magento indexer:reindex

docker compose exec php bin/magento cache:flush
```

**Tip:** Create new products using Add Product instead of editing an existing product into a new one. Existing URL keys may cause conflicts.

---

## ⚙️ Storefront Configuration

The storefront supports configurable environment settings.

| Setting | Location | Default |
|---|---|---|
| Store Name | NEXT_PUBLIC_STORE_NAME | Nadeem Hub |
| Magento URL | MAGENTO_URL | http://nginx |

Configuration is available in:

`docker-compose.override.yml`

The default store name is also configured in:

`frontend/lib/magento.ts`

After changing the store name, rebuild the frontend:

```bash
docker compose up -d --build frontend
```

---

## 🐳 Useful Docker Commands

Here are some commonly used commands for managing the application.

| Task | Command |
|---|---|
| View running containers | `docker compose ps` |
| View frontend logs | `docker compose logs -f frontend` |
| Stop containers | `docker compose stop` |
| Start containers | `docker compose start` |
| Remove containers | `docker compose down` |
| Remove containers and data | `docker compose down -v` |
| Access PHP container | `docker compose exec php bash` |
| Clear Magento cache | `docker compose exec php bin/magento cache:flush` |
| Rebuild search index | `docker compose exec php bin/magento indexer:reindex` |

---

## 🔧 Troubleshooting

Common issues and their solutions:

| Problem | Solution |
|---|---|
| localhost:8080 refuses to connect | Restart Nginx using `docker compose restart nginx` |
| localhost:3000 refuses to connect | Check frontend logs using `docker compose logs frontend --tail 40` |
| 502 Bad Gateway | Check whether the PHP container is running using `docker compose logs php` |
| Composer authentication error | Verify that Public and Private Keys are entered correctly |
| Composer reports ext-ftp missing | Rebuild the PHP image using `docker compose up -d --build php` |
| OpenSearch keeps stopping | Run `sudo sysctl -w vm.max_map_count=262144` and restart OpenSearch |
| Product not appearing in storefront | Verify product status, stock and visibility; then reindex and flush cache |
| Product image displays incorrectly | Check Base, Small and Thumbnail image roles in Magento |
| Duplicate URL key error | Set a different URL Key under Search Engine Optimization |
| Permission denied on src folder | Run `sudo chown -R 1000:1000 src` |

---

## 📊 Project Progress

### ✅ Implemented Features

- [x] Docker-based application architecture
- [x] Magento 2 backend integration
- [x] Next.js storefront
- [x] GraphQL integration
- [x] Home page
- [x] Shop page
- [x] Product details page
- [x] Shopping cart
- [x] Category filtering
- [x] Product search
- [x] Product sorting
- [x] Pagination
- [x] Guest shopping cart
- [x] Add products to cart
- [x] Update product quantities
- [x] Remove products from cart
- [x] Live product data from Magento

### 🚧 Planned Features

- [ ] Checkout functionality
- [ ] Payment gateway integration
- [ ] Customer login and accounts
- [ ] Product options (Size, Colour)
- [ ] Production deployment
- [ ] HTTPS configuration
- [ ] Production security configuration

---

## 🔐 Security Considerations

Before deploying this application to a production server:

- Never commit Adobe Marketplace credentials or `auth.json`.
- Never expose `src/app/etc/env.php`.
- Replace all default passwords with strong credentials.
- Configure HTTPS for secure communication.
- Do not expose database port 3306 publicly.
- Do not expose Redis port 6379 publicly.
- Do not expose OpenSearch port 9200 publicly.
- Do not expose phpMyAdmin port 8081 publicly.

Always use secure environment variables and production-ready configurations.

---

## 👨‍💻 Author

**Muhammad Nadeem**

Full-Stack Web & DevOps Developer

- GitHub: [@Nadeem4054](https://github.com/Nadeem4054)
- Docker Hub: [@nadeem599](https://hub.docker.com/u/nadeem599)

---

## ⭐ Support

If you find this project useful or interesting, consider giving it a ⭐ on GitHub.

**Built with ❤️ by Muhammad Nadeem**

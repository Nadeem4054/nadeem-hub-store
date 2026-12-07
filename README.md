Nadeem Hub: Magento 2 + Next.js Store (Docker)

A complete online store that runs on your own computer with one command.

Magento 2.4 is the backend. It manages products, prices, stock, carts and orders.
Next.js (React) + Tailwind CSS is the storefront customers see. It reads data from Magento through GraphQL.
Docker Compose starts everything together: web server, PHP, database, search engine, cache and the storefront.

You add products in the Magento admin panel and they appear on the storefront by themselves.

How it works
Browser
   |
   v
Storefront (Next.js)  :3000
   |   GraphQL
   v
Nginx  :8080  ->  PHP-FPM (Magento)  ->  MariaDB (database)
                                     ->  OpenSearch (search)
                                     ->  Redis (cache, sessions)
What is inside
Service	Container	Image	Port
Storefront	magento_frontend	built from frontend/	3000
Web server	magento_nginx	nginx:1.25	8080
Magento (PHP 8.3)	magento_php	built from Dockerfile	internal (9000)
Database	magento_db	mariadb:10.6	internal (3306)
Search	magento_opensearch	opensearch:2.12.0	internal (9200)
Cache and sessions	magento_redis	redis:7-alpine	internal (6379)
Database viewer	magento_pma	phpmyadmin:5	8081
Project structure
.
├── Dockerfile                    # PHP 8.3 image with all Magento extensions
├── docker-compose.yml            # Magento, database, search, cache, nginx, phpMyAdmin
├── docker-compose.override.yml   # Adds the storefront (loaded automatically)
├── nginx/
│   └── default.conf              # Nginx settings for Magento
├── frontend/                     # Next.js storefront
│   ├── app/                      # Pages: home, shop, product, cart
│   ├── components/               # Header, footer, product card, cart
│   └── lib/magento.ts            # Magento GraphQL client
└── src/                          # Magento code (you download it in Step 4)
Requirements
Docker and Docker Compose
At least 8 GB of RAM (6 GB is the minimum)
About 10 GB of free disk space
A free Adobe Commerce Marketplace account to get access keys: https://commercemarketplace.adobe.com (My Profile, then Access Keys)
Quick start
1. Clone the project
bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO
mkdir -p src
2. Prepare your system (Linux only)

OpenSearch needs a higher memory limit:

bash
sudo sysctl -w vm.max_map_count=262144
3. Start the containers
bash
docker compose up -d --build

The first build takes 5 to 10 minutes. Check that everything is running:

bash
docker compose ps

magento_nginx may stop at this point. This is normal, because Magento is not downloaded yet. Step 5 restarts it.

4. Download Magento

Use your Marketplace keys when asked: Public Key is the username and Private Key is the password.

bash
docker compose exec php composer create-project --repository-url=https://repo.magento.com/ magento/project-community-edition .

This takes 10 to 20 minutes. Answer y when Composer asks to store the credentials.

5. Restart nginx
bash
docker compose restart nginx
6. Install Magento
bash
docker compose exec php bin/magento setup:install \
  --base-url=http://localhost:8080/ \
  --db-host=db --db-name=magento --db-user=magento --db-password=magento \
  --search-engine=opensearch --opensearch-host=opensearch --opensearch-port=9200 \
  --session-save=redis --session-save-redis-host=redis \
  --cache-backend=redis --cache-backend-redis-server=redis \
  --admin-firstname=Admin --admin-lastname=User --admin-email=admin@example.com \
  --admin-user=admin --admin-password='Admin@12345' \
  --backend-frontname=admin

This takes 10 to 15 minutes. You should see [SUCCESS]: Magento installation complete.

7. Finish the setup

Turn off two-factor login for local use, then clear the cache and build the search index:

bash
docker compose exec php bin/magento module:disable Magento_AdminAdobeImsTwoFactorAuth Magento_TwoFactorAuth
docker compose exec php bin/magento cache:flush
docker compose exec php bin/magento indexer:reindex
8. Open the store
What	URL
Storefront	http://localhost:3000
Magento store (default theme)	http://localhost:8080
Magento admin	http://localhost:8080/admin
phpMyAdmin (database)	http://localhost:8081
Logins (local testing only)
Where	Username	Password
Magento admin	admin	Admin@12345
phpMyAdmin / database	magento	magento
Database root	root	rootpass

Change all of these before using the project on a real server.

Add your first product
Open the admin panel and go to Catalog, Products, Add Product.
Fill in Product Name, Price and Quantity. Keep Enable Product on and Stock Status on In Stock.
Upload a photo under Images And Videos.
Optional: pick or create a Category.
Click Save.
Open http://localhost:3000/shop. Your product is there.

If it does not appear after a few seconds, run:

bash
docker compose exec php bin/magento indexer:reindex
docker compose exec php bin/magento cache:flush

Tip: create each product with Add Product. Do not edit an old product into a new one, because its URL key stays the same and will conflict later.

Storefront settings
Setting	Where	Default
Store name	NEXT_PUBLIC_STORE_NAME in docker-compose.override.yml and the default in frontend/lib/magento.ts	Nadeem Hub
Magento URL used by the storefront	MAGENTO_URL in docker-compose.override.yml	http://nginx

After changing the store name, rebuild the storefront:

bash
docker compose up -d --build frontend
Useful commands
Task	Command
See running containers	docker compose ps
Follow the logs of one service	docker compose logs -f frontend
Stop everything	docker compose stop
Start again	docker compose start
Remove containers (data is kept)	docker compose down
Remove containers and all data	docker compose down -v
Open a shell inside the PHP container	docker compose exec php bash
Clear the Magento cache	docker compose exec php bin/magento cache:flush
Rebuild the search index	docker compose exec php bin/magento indexer:reindex
Troubleshooting
Problem	Fix
localhost:8080 refuses to connect	nginx stopped. Run docker compose restart nginx
localhost:3000 refuses to connect	Run docker compose logs frontend --tail 40 and read the error
502 Bad Gateway	PHP is not running. Run docker compose logs php
Composer says Authentication required or Invalid credentials	The Marketplace keys are swapped or have extra spaces
Composer says ext-ftp is missing	Rebuild the image: docker compose up -d --build php
OpenSearch container keeps stopping	Run sudo sysctl -w vm.max_map_count=262144, then docker compose restart opensearch
Product is in the admin but not in the storefront	Check it is enabled, in stock and visible. Then run the reindex and cache commands
Product shows a letter instead of a photo	Open the product, check the image Role (Base, Small, Thumbnail), then save
The value specified in the URL Key field would generate a URL that already exists	Open Search Engine Optimization on the product and set a different URL Key
Permission denied on the src folder	sudo chown -R 1000:1000 src
What is done and what is next

Done

Home, shop, product and cart pages
Category filter, search, sorting and pages
Guest cart (add, change quantity, remove)
Live data from Magento

Next

Checkout and payment
Customer login and account
Product options (size, colour)
Production setup (HTTPS, strong passwords, no public database ports)
Security notes
Never commit your Marketplace keys (auth.json) or src/app/etc/env.php.
The passwords in this README are for local testing only.
On a real server, do not expose ports 3306, 6379, 9200 and 8081 to the internet.
Author

Nadeem (@nadeem599 on Docker Hub)

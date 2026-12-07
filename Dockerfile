FROM php:8.3-fpm

# System packages + libraries needed by Magento 2
RUN apt-get update && apt-get install -y --no-install-recommends \
    git unzip curl cron default-mysql-client \
    libfreetype6-dev libjpeg62-turbo-dev libpng-dev libwebp-dev \
    libzip-dev libxml2-dev libxslt1-dev libicu-dev libonig-dev libsodium-dev \
    && rm -rf /var/lib/apt/lists/*

# PHP extensions required by Magento 2.4.x
RUN docker-php-ext-configure gd --with-freetype --with-jpeg --with-webp \
    && docker-php-ext-install -j"$(nproc)" \
       bcmath ftp gd intl mbstring opcache pdo_mysql soap sockets xsl zip sodium

# PHP settings
RUN { \
    echo "memory_limit=2G"; \
    echo "max_execution_time=1800"; \
    echo "zlib.output_compression=On"; \
    echo "realpath_cache_size=10M"; \
    echo "realpath_cache_ttl=7200"; \
    echo "opcache.enable=1"; \
    echo "opcache.memory_consumption=512"; \
    echo "opcache.max_accelerated_files=60000"; \
    echo "opcache.validate_timestamps=1"; \
    } > /usr/local/etc/php/conf.d/magento.ini

# Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Non-root user (same UID as typical host user)
RUN useradd -m -u 1000 magento && mkdir -p /var/www/html && chown -R magento:magento /var/www/html

WORKDIR /var/www/html
USER magento

EXPOSE 9000
CMD ["php-fpm"]

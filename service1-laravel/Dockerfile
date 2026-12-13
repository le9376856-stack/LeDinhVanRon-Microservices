
# ==================================================
# LeDinhVanRon - Laravel 13 / PHP 8.3 / MySQL 8
# Dockerfile for Microservices LAB 8-9
# ==================================================

FROM php:8.3.37-fpm-bookworm

WORKDIR /var/www/html

# 1. Install system packages and PHP extensions
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        git \
        unzip \
        libzip-dev \
        libicu-dev \
        libonig-dev \
        libxml2-dev \
    && docker-php-ext-install \
        pdo_mysql \
        zip \
        intl \
        mbstring \
        dom \
    && rm -rf /var/lib/apt/lists/*

# 2. Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# 3. Copy Composer dependency files
COPY composer.json composer.lock ./

# 4. Install dependencies, including development packages
# Laravel Pail needs to be available during package discovery
RUN composer install \
    --prefer-dist \
    --no-interaction \
    --no-progress \
    --no-scripts \
    --optimize-autoloader

# 5. Copy Laravel application source code
COPY . /var/www/html

# 6. Create directories required by Laravel
RUN mkdir -p \
        storage/framework/cache/data \
        storage/framework/sessions \
        storage/framework/views \
        storage/logs \
        bootstrap/cache

# 7. Discover installed Laravel packages
# APP_KEY is supplied at runtime, not embedded in image
RUN APP_ENV=local \
    APP_DEBUG=false \
    php artisan package:discover --ansi

# 8. Set write permissions for Laravel
RUN chown -R www-data:www-data storage bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache

# 9. PHP-FPM listens on port 9000
EXPOSE 9000

# 10. Start PHP-FPM
CMD ["php-fpm"]


FROM composer:2 AS composer_source

FROM php:8.3-cli-bookworm

RUN apt-get update && apt-get install -y \
    git unzip libzip-dev libicu-dev \
    libonig-dev libxml2-dev \
    && docker-php-ext-install \
    zip intl mbstring dom \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer_source /usr/bin/composer /usr/local/bin/composer

WORKDIR /app

CMD ["composer", "--version"]

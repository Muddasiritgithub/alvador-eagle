#!/bin/sh
# Runs every time the server (re)starts.
set -e

# Managed MySQL (e.g. Aiven) requires an SSL certificate. Paste the CA file's
# contents into the MYSQL_CA_PEM environment variable and it is written here.
if [ -n "$MYSQL_CA_PEM" ]; then
    printf '%s\n' "$MYSQL_CA_PEM" > /app/storage/mysql-ca.pem
    export MYSQL_ATTR_SSL_CA=/app/storage/mysql-ca.pem
fi

php artisan config:cache
php artisan route:cache
php artisan migrate --force
php artisan app:seed-if-empty   # only seeds a brand-new database

# Laravel's built-in server; PHP_CLI_SERVER_WORKERS lets it handle requests in parallel.
exec php artisan serve --host=0.0.0.0 --port="${PORT:-8000}"

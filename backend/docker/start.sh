#!/bin/sh
# Runs every time the server (re)starts.
set -e

# Managed databases (e.g. Aiven) use SSL. Put the provider's CA certificate in
# the DB_CA_PEM environment variable; it is written to a file and used to verify
# the database server (PostgreSQL: sslrootcert, MySQL: MYSQL_ATTR_SSL_CA).
if [ -n "$DB_CA_PEM" ]; then
    printf '%s\n' "$DB_CA_PEM" > /app/storage/db-ca.pem
    export DB_SSLROOTCERT=/app/storage/db-ca.pem
    export MYSQL_ATTR_SSL_CA=/app/storage/db-ca.pem
fi

php artisan config:cache
php artisan route:cache
php artisan migrate --force
php artisan app:seed-if-empty   # only seeds a brand-new database

# Laravel's built-in server; PHP_CLI_SERVER_WORKERS lets it handle requests in parallel.
exec php artisan serve --host=0.0.0.0 --port="${PORT:-8000}"

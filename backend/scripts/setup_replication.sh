#!/bin/bash

# Настройка основной реплики
PRIMARY_DB="your_primary_db"
REPLICA_USER="replicator"
REPLICA_PASSWORD="strongpassword"

echo "Настройка репликации PostgreSQL..."

# Проверка прав
if [ "$(id -u)" -ne 0 ]; then
  echo "Этот скрипт должен запускаться с правами root" >&2
  exit 1
fi

# Настройка postgresql.conf
echo "Настройка postgresql.conf..."
sudo -u postgres sed -i "s/#wal_level = replica/wal_level = replica/" /etc/postgresql/*/main/postgresql.conf
sudo -u postgres sed -i "s/#max_wal_senders = 10/max_wal_senders = 3/" /etc/postgresql/*/main/postgresql.conf
sudo -u postgres sed -i "s/#hot_standby = on/hot_standby = on/" /etc/postgresql/*/main/postgresql.conf

# Настройка pg_hba.conf
echo "Настройка pg_hba.conf..."
echo "host replication ${REPLICA_USER} 0.0.0.0/0 md5" | sudo -u postgres tee -a /etc/postgresql/*/main/pg_hba.conf

# Создание пользователя репликации
echo "Создание пользователя репликации..."
sudo -u postgres psql -c "CREATE ROLE ${REPLICA_USER} WITH REPLICATION LOGIN PASSWORD '${REPLICA_PASSWORD}';"

# Перезагрузка PostgreSQL
echo "Перезагрузка PostgreSQL..."
sudo systemctl restart postgresql

echo "Настройка основной реплики завершена!"
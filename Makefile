.PHONY: help up down restart logs seed queries clean

help:
	@echo "Apple Music Analytics - Docker Commands"
	@echo ""
	@echo "Available commands:"
	@echo "  make up          - Start all services"
	@echo "  make down        - Stop all services"
	@echo "  make restart     - Restart all services"
	@echo "  make logs        - View logs from all services"
	@echo "  make logs-mongo  - View MongoDB logs only"
	@echo "  make seed        - Run database seeding scripts"
	@echo "  make queries     - Run all analytics queries"
	@echo "  make clean       - Remove all containers and volumes"
	@echo "  make status      - Check status of services"

up:
	@echo "Starting Apple Music Analytics services..."
	docker-compose up -d
	@echo "Services started! MongoDB: localhost:27017, Mongo Express: localhost:8081"

down:
	@echo "Stopping services..."
	docker-compose down

restart:
	@echo "Restarting services..."
	docker-compose restart

logs:
	docker-compose logs -f

logs-mongo:
	docker-compose logs -f mongodb

seed:
	@echo "Creating collections and indexes..."
	docker-compose exec mongodb mongosh -u admin -p applemusic2024 --authenticationDatabase admin apple_music_analytics --eval "db.getCollectionNames()" || true
	@echo "Running seeding scripts..."
	docker-compose exec -T mongodb mongosh -u admin -p applemusic2024 --authenticationDatabase admin < scripts/01-create-collections.js
	@echo "Seeding data (this may take a moment)..."
	node scripts/02-seed-data.js
	@echo "Database seeded successfully!"

queries:
	@echo "Running all analytics queries..."
	node queries/run-all-queries.js

clean:
	@echo "Removing all containers and volumes..."
	docker-compose down -v
	@echo "Cleanup complete!"

status:
	@echo "Service Status:"
	docker-compose ps

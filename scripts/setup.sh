#!/bin/bash

# Apple Music Analytics - Setup Script
# This script sets up the entire environment

set -e

echo "======================================"
echo "Apple Music Analytics - Setup"
echo "======================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "Error: Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Docker is installed"
echo "✓ Docker Compose is installed"
echo "✓ Node.js is installed"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "✓ .env file created"
else
    echo "✓ .env file already exists"
fi

# Install Node.js dependencies
echo ""
echo "Installing Node.js dependencies..."
npm install
echo "✓ Dependencies installed"

# Start Docker services
echo ""
echo "Starting Docker services..."
docker-compose up -d

# Wait for MongoDB to be ready
echo ""
echo "Waiting for MongoDB to be ready..."
sleep 10

# Check MongoDB health
echo "Checking MongoDB connection..."
docker-compose exec -T mongodb mongosh -u admin -p applemusic2024 --authenticationDatabase admin --eval "db.adminCommand('ping')" > /dev/null 2>&1

if [ $? -eq 0 ]; then
    echo "✓ MongoDB is running and healthy"
else
    echo "✗ MongoDB is not responding. Please check logs with: docker-compose logs mongodb"
    exit 1
fi

# Run setup scripts
echo ""
echo "Creating database collections and indexes..."
node scripts/01-create-collections.js

echo ""
echo "Seeding database with sample data..."
node scripts/02-seed-data.js

echo ""
echo "======================================"
echo "Setup Complete!"
echo "======================================"
echo ""
echo "Services running:"
echo "  MongoDB:        localhost:27017"
echo "  Mongo Express:  http://localhost:8081"
echo ""
echo "Credentials:"
echo "  MongoDB User:   admin"
echo "  MongoDB Pass:   applemusic2024"
echo "  Mongo Express:  admin/admin"
echo ""
echo "Next steps:"
echo "  1. Run queries: node queries/run-all-queries.js"
echo "  2. View MongoDB: http://localhost:8081"
echo "  3. Stop services: docker-compose down"
echo ""

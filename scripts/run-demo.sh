#!/bin/bash

# Apple Music Analytics - Demo Script
# This script runs a complete demo of all queries

set -e

echo "======================================"
echo "Apple Music Analytics - Live Demo"
echo "======================================"
echo ""

# Check if MongoDB is running
if ! docker-compose ps | grep -q "mongodb.*Up"; then
    echo "Error: MongoDB is not running. Start with: docker-compose up -d"
    exit 1
fi

echo "Running all 5 analytics queries..."
echo ""
echo "======================================"
echo ""

# Query 1: Artist Royalties
echo "1/5 - Artist Royalties Report"
echo "--------------------------------------"
node queries/01-artist-royalties.js
echo ""
read -p "Press Enter to continue to next query..."
echo ""

# Query 2: Top Regional Songs
echo "2/5 - Top 10 Regional Songs (Guatemala)"
echo "--------------------------------------"
node queries/02-top-regional-songs.js
echo ""
read -p "Press Enter to continue to next query..."
echo ""

# Query 3: Zombie Users
echo "3/5 - Zombie Premium Users"
echo "--------------------------------------"
node queries/03-zombie-users.js
echo ""
read -p "Press Enter to continue to next query..."
echo ""

# Query 4: Genre Demographics
echo "4/5 - Reggaeton Demographics"
echo "--------------------------------------"
node queries/04-genre-demographics.js
echo ""
read -p "Press Enter to continue to next query..."
echo ""

# Query 5: Heavy Users
echo "5/5 - Bad Bunny Super Fans"
echo "--------------------------------------"
node queries/05-heavy-users.js
echo ""

echo "======================================"
echo "Demo Complete!"
echo "======================================"
echo ""
echo "All 5 queries executed successfully."
echo "Check Mongo Express at http://localhost:8081"
echo ""

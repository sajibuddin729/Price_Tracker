#!/bin/bash

# run_all.sh - Unified project execution script
# Author: Price Radar Setup

# Colors for better output
GREEN='\033[0;32m'
NC='\033[0m' # No Color
BLUE='\033[0;34m'

echo -e "${BLUE}Starting Price Tracker project...${NC}"

echo -e "${BLUE}Checking for processes on port 3000...${NC}"
# Kill any process on port 3000
PID=$(lsof -t -i:3000)
if [ -n "$PID" ]; then
    echo -e "${BLUE}Stopping process $PID on port 3000...${NC}"
    kill -9 $PID
else
    echo -e "${GREEN}Port 3000 is free.${NC}"
fi

# Check for pnpm
if ! command -v pnpm &> /dev/null
then
    echo "pnpm could not be found. Please install it with 'npm install -g pnpm'."
    exit 1
fi

# Check for node_modules
if [ ! -d "node_modules" ]; then
    echo -e "${BLUE}node_modules not found. Installing dependencies with pnpm...${NC}"
    pnpm install
else
    echo -e "${GREEN}Dependencies already installed.${NC}"
fi

echo -e "${GREEN}Running project in development mode...${NC}"
pnpm dev

#!/bin/bash

# EC2 Setup Script - Run this on your EC2 instance
# This script sets up Node.js, PM2, and clones your repository

set -e

echo "🚀 Setting up EC2 for Portfolio Backend..."

# Update system
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
echo "📦 Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify Node.js installation
node_version=$(node --version)
npm_version=$(npm --version)
echo "✅ Node.js $node_version installed"
echo "✅ npm $npm_version installed"

# Install PM2
echo "📦 Installing PM2..."
sudo npm install -g pm2

# Install Git
echo "📦 Installing Git..."
sudo apt install -y git

# Install Nginx (optional)
echo "📦 Installing Nginx..."
sudo apt install -y nginx

echo "✅ System setup complete!"
echo ""
echo "Next steps:"
echo "1. Clone your repository: git clone YOUR_REPO_URL"
echo "2. cd react-resume-project/backend"
echo "3. npm install --production"
echo "4. Create .env file with your MongoDB URI"
echo "5. From project root: pm2 start ecosystem.config.js"
echo "6. pm2 save && pm2 startup"


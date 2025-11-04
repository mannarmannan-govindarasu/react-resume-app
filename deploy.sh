#!/bin/bash

# AWS Deployment Script for MERN Portfolio
# This script helps deploy the application to AWS

echo "🚀 Starting AWS Deployment..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${YELLOW}⚠️  AWS CLI not found. Please install it first.${NC}"
    exit 1
fi

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm install
npm run build
cd ..

# Option 1: Deploy to S3 + CloudFront (Static Frontend)
echo -e "${GREEN}📤 Deploying frontend to S3...${NC}"
# aws s3 sync frontend/dist s3://your-bucket-name --delete
# aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"

# Option 2: Deploy backend to EC2
echo -e "${GREEN}📤 Preparing backend for EC2...${NC}"
# Copy files to EC2 or use CodeDeploy

echo -e "${GREEN}✅ Deployment preparation complete!${NC}"
echo -e "${YELLOW}⚠️  Please configure your AWS credentials and bucket names before running.${NC}"


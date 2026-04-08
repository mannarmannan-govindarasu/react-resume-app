#!/bin/bash

# Frontend Deployment Script
# Builds and deploys frontend to AWS S3 + CloudFront

set -e  # Exit on error

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting Frontend Deployment...${NC}"

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}❌ AWS CLI not found. Please install it first.${NC}"
    echo "Visit: https://aws.amazon.com/cli/"
    exit 1
fi

# Check if AWS credentials are configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo -e "${RED}❌ AWS credentials not configured.${NC}"
    echo "Run: aws configure"
    exit 1
fi

# Get S3 bucket name
echo -e "${YELLOW}📦 Available S3 buckets:${NC}"
aws s3 ls
echo ""
read -p "Enter your S3 bucket name: " S3_BUCKET

if [ -z "$S3_BUCKET" ]; then
    echo -e "${RED}❌ S3 bucket name is required${NC}"
    exit 1
fi

# Get CloudFront distribution ID
echo -e "${YELLOW}📡 Available CloudFront distributions:${NC}"
aws cloudfront list-distributions --query 'DistributionList.Items[*].[Id,DomainName]' --output table
echo ""
read -p "Enter your CloudFront Distribution ID: " CF_DIST_ID

if [ -z "$CF_DIST_ID" ]; then
    echo -e "${YELLOW}⚠️  CloudFront Distribution ID not provided. Skipping cache invalidation.${NC}"
    SKIP_INVALIDATION=true
fi

# Build frontend
echo -e "${GREEN}📦 Building frontend...${NC}"
cd frontend

if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing dependencies...${NC}"
    npm install
fi

npm run build

if [ ! -d "dist" ]; then
    echo -e "${RED}❌ Build failed - dist folder not found${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build successful!${NC}"

# Deploy to S3
echo -e "${GREEN}📤 Deploying to S3...${NC}"
aws s3 sync dist/ s3://$S3_BUCKET --delete

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Files uploaded to S3 successfully!${NC}"
else
    echo -e "${RED}❌ Failed to upload to S3${NC}"
    exit 1
fi

# Invalidate CloudFront cache
if [ "$SKIP_INVALIDATION" != "true" ]; then
    echo -e "${GREEN}🔄 Invalidating CloudFront cache...${NC}"
    INVALIDATION_ID=$(aws cloudfront create-invalidation \
        --distribution-id $CF_DIST_ID \
        --paths "/*" \
        --query 'Invalidation.Id' \
        --output text)
    
    echo -e "${GREEN}✅ Cache invalidation created: $INVALIDATION_ID${NC}"
    echo -e "${YELLOW}⏳ Please wait 2-3 minutes for cache to clear${NC}"
fi

echo ""
echo -e "${GREEN}✅ Deployment complete!${NC}"
echo -e "${YELLOW}📝 Your updated resume should be live in 2-3 minutes${NC}"






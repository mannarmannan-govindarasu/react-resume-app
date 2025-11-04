#!/bin/bash

# Frontend Deployment Script for AWS S3 + CloudFront
# Usage: ./deploy-frontend.sh BUCKET_NAME DISTRIBUTION_ID

set -e

BUCKET_NAME=$1
DISTRIBUTION_ID=$2

if [ -z "$BUCKET_NAME" ] || [ -z "$DISTRIBUTION_ID" ]; then
    echo "❌ Error: Missing required parameters"
    echo "Usage: ./deploy-frontend.sh BUCKET_NAME DISTRIBUTION_ID"
    echo "Example: ./deploy-frontend.sh my-portfolio-bucket E1234567890ABC"
    exit 1
fi

echo "🚀 Starting frontend deployment..."
echo "📦 Bucket: $BUCKET_NAME"
echo "🌐 Distribution: $DISTRIBUTION_ID"

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI not found. Please install it first."
    exit 1
fi

# Check if .env.production exists
if [ ! -f "frontend/.env.production" ]; then
    echo "⚠️  Warning: frontend/.env.production not found"
    echo "Creating default .env.production..."
    echo "VITE_API_URL=http://localhost:5000/api" > frontend/.env.production
    echo "⚠️  Please update frontend/.env.production with your backend URL before deploying!"
    read -p "Press Enter to continue or Ctrl+C to cancel..."
fi

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm install
npm run build

if [ ! -d "dist" ]; then
    echo "❌ Build failed: dist directory not found"
    exit 1
fi

# Deploy to S3
echo "📤 Uploading to S3..."
aws s3 sync dist/ s3://$BUCKET_NAME --delete

# Invalidate CloudFront cache
echo "🔄 Invalidating CloudFront cache..."
aws cloudfront create-invalidation \
    --distribution-id $DISTRIBUTION_ID \
    --paths "/*" \
    --no-cli-pager

echo "✅ Frontend deployed successfully!"
echo "🌐 Your site should be available at your CloudFront URL shortly"
echo "   (Cache invalidation may take a few minutes)"


#!/bin/bash

# Complete AWS Platform Setup Script
# This script helps you set up the entire AWS infrastructure

set -e

echo "🚀 AWS Platform Setup for MERN Portfolio"
echo "========================================"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check prerequisites
echo "📋 Checking prerequisites..."

# Check AWS CLI
if ! command -v aws &> /dev/null; then
    echo -e "${RED}❌ AWS CLI not found. Please install it first.${NC}"
    echo "   Visit: https://aws.amazon.com/cli/"
    exit 1
fi
echo -e "${GREEN}✅ AWS CLI found${NC}"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js not found. Please install Node.js 18+.${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Node.js $(node --version) found${NC}"

# Check CDK
if ! command -v cdk &> /dev/null; then
    echo -e "${YELLOW}⚠️  AWS CDK not found. Installing...${NC}"
    npm install -g aws-cdk
fi
echo -e "${GREEN}✅ AWS CDK $(cdk --version | cut -d' ' -f1) found${NC}"

# Get AWS account info
echo ""
echo "🔍 Checking AWS credentials..."
AWS_ACCOUNT=$(aws sts get-caller-identity --query Account --output text 2>/dev/null || echo "")
AWS_REGION=$(aws configure get region || echo "us-east-1")

if [ -z "$AWS_ACCOUNT" ]; then
    echo -e "${RED}❌ AWS credentials not configured.${NC}"
    echo "   Run: aws configure"
    exit 1
fi

echo -e "${GREEN}✅ AWS Account: $AWS_ACCOUNT${NC}"
echo -e "${GREEN}✅ AWS Region: $AWS_REGION${NC}"

# Setup infrastructure
echo ""
echo "📦 Setting up infrastructure..."
cd infrastructure

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Build
echo "Building TypeScript..."
npm run build

# Bootstrap CDK (if needed)
echo ""
echo "🔧 Checking CDK bootstrap..."
if ! aws cloudformation describe-stacks --stack-name CDKToolkit --region $AWS_REGION &>/dev/null; then
    echo -e "${YELLOW}⚠️  CDK not bootstrapped. Bootstrapping now...${NC}"
    cdk bootstrap aws://$AWS_ACCOUNT/$AWS_REGION
    echo -e "${GREEN}✅ CDK bootstrapped${NC}"
else
    echo -e "${GREEN}✅ CDK already bootstrapped${NC}"
fi

# Ask for configuration
echo ""
echo "⚙️  Configuration"
echo "=================="
read -p "MongoDB Atlas URI: " MONGODB_URI
read -p "Domain name (optional, press Enter to skip): " DOMAIN_NAME
read -p "Certificate ARN (optional, press Enter to skip): " CERTIFICATE_ARN

# Export environment variables
export CDK_DEFAULT_ACCOUNT=$AWS_ACCOUNT
export CDK_DEFAULT_REGION=$AWS_REGION
export MONGODB_URI=$MONGODB_URI
[ ! -z "$DOMAIN_NAME" ] && export DOMAIN_NAME=$DOMAIN_NAME
[ ! -z "$CERTIFICATE_ARN" ] && export CERTIFICATE_ARN=$CERTIFICATE_ARN

# Review and deploy
echo ""
echo "📊 Reviewing changes..."
cdk diff || true

echo ""
read -p "Deploy infrastructure? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🚀 Deploying infrastructure..."
    cdk deploy --all --require-approval never
    
    echo ""
    echo -e "${GREEN}✅ Infrastructure deployed successfully!${NC}"
    echo ""
    echo "📝 Next steps:"
    echo "1. Note the outputs (S3 bucket, EC2 IP, etc.)"
    echo "2. Configure EC2 instance (see AWS_PLATFORM_SETUP.md)"
    echo "3. Setup GitHub Actions secrets"
    echo "4. Deploy frontend to S3"
else
    echo "Deployment cancelled."
fi

cd ..


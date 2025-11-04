# AWS CDK Infrastructure

This directory contains the AWS CDK code to deploy the complete infrastructure for the MERN portfolio application.

## What This Creates

- **S3 Bucket**: Hosts the React frontend
- **CloudFront Distribution**: CDN for fast global delivery
- **VPC**: Virtual network for EC2
- **EC2 Instance**: Runs the Node.js backend
- **Security Groups**: Network security rules
- **IAM Roles**: Permissions for EC2
- **Route53 Records**: DNS configuration (if domain provided)

## Quick Start

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Deploy infrastructure
cdk deploy --all
```

## Prerequisites

1. AWS CLI configured
2. AWS CDK installed: `npm install -g aws-cdk`
3. CDK bootstrapped: `cdk bootstrap aws://ACCOUNT_ID/REGION`

## Configuration

Set environment variables or create `.env` file:

```env
AWS_ACCOUNT_ID=123456789012
AWS_REGION=us-east-1
DOMAIN_NAME=yourdomain.com
CERTIFICATE_ARN=arn:aws:acm:...
MONGODB_URI=mongodb+srv://...
```

## Commands

```bash
# Build
npm run build

# Deploy
npm run deploy

# Destroy
npm run destroy

# View diff
cdk diff

# List stacks
cdk list
```

## Outputs

After deployment, CDK will output:
- Frontend URL (CloudFront)
- S3 Bucket Name
- EC2 Instance ID and IP
- SSH Command

Use these to configure your application.


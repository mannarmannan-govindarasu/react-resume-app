# Complete AWS Platform Setup Guide

This guide will help you create a complete, automated AWS deployment platform for your MERN portfolio.

## 🏗️ Architecture Overview

```
┌─────────────────┐
│   CloudFront     │ ← Frontend (React)
│   Distribution   │
└────────┬─────────┘
         │
    ┌────▼────┐
    │   S3    │ ← Static Website Hosting
    │  Bucket │
    └─────────┘

┌─────────────────┐
│   EC2 Instance  │ ← Backend (Node.js + Express)
│   (t2.micro)    │
└────────┬────────┘
         │
    ┌────▼────┐
    │ MongoDB │ ← MongoDB Atlas
    │  Atlas  │
    └─────────┘
```

## 📋 Prerequisites

- [ ] AWS Account
- [ ] AWS CLI installed and configured
- [ ] Node.js 18+ installed
- [ ] Git repository pushed to GitHub
- [ ] MongoDB Atlas cluster ready
- [ ] Domain name (optional but recommended)

## 🚀 Step 1: Initial Setup

### 1.1 Install AWS CDK

```bash
npm install -g aws-cdk
cdk --version
```

### 1.2 Bootstrap CDK (First Time Only)

```bash
aws configure  # If not already done
cd infrastructure
npm install
cdk bootstrap aws://YOUR_ACCOUNT_ID/us-east-1
```

### 1.3 Configure Environment Variables

Create `infrastructure/.env`:

```env
AWS_ACCOUNT_ID=your-aws-account-id
AWS_REGION=us-east-1
DOMAIN_NAME=yourdomain.com
CERTIFICATE_ARN=arn:aws:acm:us-east-1:xxx:certificate/xxx
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
```

## 🏗️ Step 2: Deploy Infrastructure

### Option A: Deploy Everything (Recommended)

```bash
cd infrastructure

# Install dependencies
npm install

# Build TypeScript
npm run build

# Review changes
cdk diff

# Deploy infrastructure
cdk deploy --all
```

This will create:
- ✅ S3 bucket for frontend
- ✅ CloudFront distribution
- ✅ VPC with public subnet
- ✅ EC2 instance with security group
- ✅ IAM roles
- ✅ Route53 records (if domain provided)

### Option B: Deploy Step by Step

```bash
# 1. Deploy infrastructure
cd infrastructure
npm install
npm run build
cdk deploy PortfolioStack

# 2. Note the outputs (S3 bucket, EC2 IP, etc.)
```

## 🔧 Step 3: Configure EC2 Instance

### 3.1 Connect to EC2

```bash
# Get the SSH command from CDK output or AWS Console
ssh -i your-key.pem ec2-user@YOUR_EC2_IP
```

### 3.2 Setup EC2 Environment

```bash
# Run the setup script
curl -sSL https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/setup-ec2.sh | bash

# Or manually:
sudo yum update -y
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs git
sudo npm install -g pm2
```

### 3.3 Clone and Setup Backend

```bash
mkdir -p ~/app
cd ~/app
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd react-resume-project/backend

# Install dependencies
npm install --production

# Create .env file
nano .env
```

Add to `.env`:
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_connection_string
FRONTEND_URL=https://your-cloudfront-url.cloudfront.net
```

### 3.4 Start Backend with PM2

```bash
cd ~/app/react-resume-project
pm2 start ecosystem.config.js
pm2 save
pm2 startup
# Run the command PM2 provides
```

## 📦 Step 4: Deploy Frontend

### 4.1 Build Frontend Locally

```bash
cd frontend

# Create production environment file
echo "VITE_API_URL=http://YOUR_EC2_IP:5000/api" > .env.production

# Build
npm install
npm run build
```

### 4.2 Deploy to S3

```bash
# Get bucket name from CDK output
aws s3 sync dist/ s3://YOUR_BUCKET_NAME --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

### 4.3 Or Use Deployment Script

```bash
./deploy-frontend.sh YOUR_BUCKET_NAME YOUR_DISTRIBUTION_ID
```

## 🔄 Step 5: Setup CI/CD with GitHub Actions

### 5.1 Configure GitHub Secrets

Go to your GitHub repository → Settings → Secrets and variables → Actions

Add these secrets:

- `AWS_ACCESS_KEY_ID` - Your AWS access key
- `AWS_SECRET_ACCESS_KEY` - Your AWS secret key
- `AWS_ACCOUNT_ID` - Your AWS account ID
- `S3_BUCKET_NAME` - Your S3 bucket name (from CDK output)
- `CLOUDFRONT_DISTRIBUTION_ID` - Your CloudFront distribution ID
- `EC2_HOST` - Your EC2 instance IP
- `EC2_USERNAME` - ec2-user (or ubuntu for Ubuntu)
- `EC2_SSH_KEY` - Your private SSH key (content of .pem file)
- `VITE_API_URL` - Your backend API URL
- `MONGODB_URI` - Your MongoDB connection string
- `DOMAIN_NAME` - (Optional) Your domain name
- `CERTIFICATE_ARN` - (Optional) Your SSL certificate ARN

### 5.2 Push Code to Trigger Deployment

```bash
git add .
git commit -m "Setup CI/CD"
git push origin main
```

GitHub Actions will automatically:
- ✅ Build frontend
- ✅ Deploy to S3
- ✅ Invalidate CloudFront
- ✅ Deploy backend to EC2

## 🌐 Step 6: Setup Custom Domain (Optional)

### 6.1 Request SSL Certificate

```bash
# Request certificate in us-east-1 (required for CloudFront)
aws acm request-certificate \
  --domain-name yourdomain.com \
  --subject-alternative-names www.yourdomain.com \
  --validation-method DNS \
  --region us-east-1
```

### 6.2 Validate Certificate

1. Go to ACM Console
2. Add DNS records to your domain
3. Wait for validation

### 6.3 Update CDK Stack

```bash
# Update infrastructure/.env
CERTIFICATE_ARN=arn:aws:acm:us-east-1:xxx:certificate/xxx
DOMAIN_NAME=yourdomain.com

# Redeploy
cdk deploy PortfolioStack
```

## 📊 Step 7: Monitoring and Maintenance

### 7.1 Check Application Status

```bash
# Check PM2 status
ssh -i your-key.pem ec2-user@YOUR_EC2_IP
pm2 status
pm2 logs portfolio-backend

# Check CloudFront
aws cloudfront get-distribution --id YOUR_DISTRIBUTION_ID
```

### 7.2 Update Application

Simply push to GitHub - CI/CD will handle deployment automatically!

```bash
git add .
git commit -m "Update application"
git push origin main
```

### 7.3 Manual Backend Update

```bash
ssh -i your-key.pem ec2-user@YOUR_EC2_IP
cd ~/app/react-resume-project
git pull
cd backend
npm install --production
pm2 restart portfolio-backend
```

## 🛠️ Infrastructure Management

### View Stack Information

```bash
cd infrastructure
cdk list
cdk diff
```

### Update Infrastructure

```bash
cd infrastructure
# Edit lib/portfolio-stack.ts
npm run build
cdk deploy PortfolioStack
```

### Destroy Infrastructure (⚠️ Careful!)

```bash
cd infrastructure
cdk destroy PortfolioStack
```

## 💰 Cost Estimation

**Monthly Costs (Approximate):**

- S3 Storage (5 GB): $0.12
- CloudFront (10 GB transfer): $0.85
- EC2 t2.micro (730 hours): $0 (Free tier) or $8.50
- Data Transfer: $0.09/GB
- **Total**: ~$0-15/month (with free tier)

**With Free Tier:**
- First 12 months: Mostly free
- After free tier: ~$10-15/month

## 🔒 Security Best Practices

1. ✅ Use IAM roles instead of access keys where possible
2. ✅ Restrict EC2 security group to CloudFront IPs
3. ✅ Enable MongoDB Atlas IP whitelist
4. ✅ Use HTTPS (CloudFront provides this)
5. ✅ Regularly update dependencies
6. ✅ Enable CloudWatch monitoring
7. ✅ Use AWS Secrets Manager for sensitive data

## 📝 Troubleshooting

### CDK Deployment Fails

```bash
# Check AWS credentials
aws sts get-caller-identity

# Verify CDK bootstrap
cdk bootstrap aws://ACCOUNT_ID/REGION

# Check CDK version
cdk --version
```

### Frontend Not Loading

- Check S3 bucket policy
- Verify CloudFront distribution status
- Check browser console for errors
- Verify API URL in frontend build

### Backend Not Responding

```bash
# Check EC2 status
aws ec2 describe-instances --instance-ids YOUR_INSTANCE_ID

# Check security group
# Verify port 5000 is open

# Check PM2 logs
ssh -i your-key.pem ec2-user@YOUR_EC2_IP
pm2 logs portfolio-backend
```

### CI/CD Pipeline Fails

- Check GitHub Actions logs
- Verify all secrets are set correctly
- Check AWS credentials permissions
- Verify SSH key format

## 🎯 Next Steps

1. **Setup Monitoring**: Enable CloudWatch alarms
2. **Add Auto-scaling**: For high traffic
3. **Setup Backup**: Automated MongoDB backups
4. **Add CDN Caching**: Optimize CloudFront settings
5. **Implement Logging**: Centralized logging with CloudWatch

## 📚 Additional Resources

- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [PM2 Documentation](https://pm2.keymetrics.io/docs/)

---

**Need Help?** Check the detailed guides:
- `aws-deploy.md` - Manual deployment guide
- `AWS_DEPLOYMENT_CHECKLIST.md` - Step-by-step checklist


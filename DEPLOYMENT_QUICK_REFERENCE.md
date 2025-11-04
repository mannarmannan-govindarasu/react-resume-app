# Deployment Quick Reference

## 🚀 One-Command Setup

```bash
./setup-aws-platform.sh
```

## 📋 Manual Steps

### 1. Infrastructure (CDK)

```bash
cd infrastructure
npm install
npm run build
cdk deploy --all
```

### 2. EC2 Setup

```bash
# SSH to EC2
ssh -i your-key.pem ec2-user@EC2_IP

# Run setup
curl -sSL https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/setup-ec2.sh | bash

# Clone repo
git clone YOUR_REPO_URL
cd react-resume-project/backend
npm install --production

# Create .env
nano .env

# Start with PM2
cd ..
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 3. Frontend Deployment

```bash
cd frontend
echo "VITE_API_URL=http://EC2_IP:5000/api" > .env.production
npm install
npm run build

# Deploy
aws s3 sync dist/ s3://BUCKET_NAME --delete
aws cloudfront create-invalidation --distribution-id DIST_ID --paths "/*"
```

### 4. GitHub Actions Setup

1. Go to GitHub → Settings → Secrets
2. Add all required secrets (see AWS_PLATFORM_SETUP.md)
3. Push to main branch to trigger deployment

## 🔧 Common Commands

### CDK
```bash
cdk diff          # Preview changes
cdk deploy        # Deploy stack
cdk destroy       # Delete stack
cdk list          # List stacks
```

### PM2 (on EC2)
```bash
pm2 status        # Check status
pm2 logs          # View logs
pm2 restart all   # Restart all
pm2 stop all      # Stop all
```

### AWS CLI
```bash
aws s3 ls                                    # List buckets
aws s3 sync dist/ s3://bucket --delete      # Deploy frontend
aws cloudfront list-distributions            # List distributions
aws ec2 describe-instances                   # List EC2 instances
```

## 📊 Check Status

```bash
# Check CDK stack
cd infrastructure && cdk list

# Check EC2
aws ec2 describe-instances --query 'Reservations[*].Instances[*].[InstanceId,PublicIpAddress,State.Name]' --output table

# Check CloudFront
aws cloudfront list-distributions --query 'DistributionList.Items[*].[Id,DomainName,Status]' --output table
```

## 🔗 Useful Links

- AWS Console: https://console.aws.amazon.com
- CloudFront: https://console.aws.amazon.com/cloudfront
- EC2: https://console.aws.amazon.com/ec2
- S3: https://console.aws.amazon.com/s3

## ⚠️ Troubleshooting

| Issue | Solution |
|------|----------|
| CDK deploy fails | Check AWS credentials, bootstrap CDK |
| EC2 not accessible | Check security group, verify SSH key |
| Frontend not loading | Check S3 bucket policy, CloudFront status |
| Backend not responding | Check PM2 status, verify MongoDB connection |
| CI/CD fails | Check GitHub secrets, verify AWS permissions |


# Step-by-Step AWS Deployment Guide

Follow these steps in order to deploy your MERN portfolio to AWS.

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] AWS Account created (if not, go to https://aws.amazon.com)
- [ ] AWS CLI installed on your computer
- [ ] Node.js 18+ installed
- [ ] Git installed
- [ ] MongoDB Atlas account (free tier available)
- [ ] GitHub account (for CI/CD)

---

## STEP 1: Install Required Tools

### 1.1 Install AWS CLI

**Windows:**
```bash
# Download from: https://awscli.amazonaws.com/AWSCLIV2.msi
# Or use PowerShell:
winget install Amazon.AWSCLI
```

**Mac:**
```bash
brew install awscli
```

**Linux:**
```bash
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

**Verify installation:**
```bash
aws --version
```

### 1.2 Install AWS CDK

```bash
npm install -g aws-cdk
cdk --version
```

### 1.3 Configure AWS Credentials

```bash
aws configure
```

You'll be asked for:
- **AWS Access Key ID**: Get from AWS Console → IAM → Users → Your User → Security Credentials
- **AWS Secret Access Key**: Same location
- **Default region**: `us-east-1` (or your preferred region)
- **Default output format**: `json`

**Get AWS Access Keys:**
1. Go to AWS Console → IAM → Users
2. Click your username (or create new user)
3. Go to "Security credentials" tab
4. Click "Create access key"
5. Choose "Command Line Interface (CLI)"
6. Copy Access Key ID and Secret Access Key

---

## STEP 2: Setup MongoDB Atlas

### 2.1 Create MongoDB Atlas Account

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a free cluster (M0)

### 2.2 Create Database User

1. Go to Database Access → Add New Database User
2. Username: `portfolio-user` (or your choice)
3. Password: Create a strong password (save it!)
4. Database User Privileges: "Atlas admin" or "Read and write to any database"

### 2.3 Whitelist IP Address

1. Go to Network Access → Add IP Address
2. Click "Add Current IP Address"
3. Or add `0.0.0.0/0` for development (not recommended for production)

### 2.4 Get Connection String

1. Go to Clusters → Click "Connect"
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database password
5. Replace `<dbname>` with `portfolio`

**Example:**
```
mongodb+srv://portfolio-user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

**Save this connection string - you'll need it later!**

---

## STEP 3: Deploy Infrastructure with CDK

### 3.1 Navigate to Infrastructure Folder

```bash
cd infrastructure
```

### 3.2 Install Dependencies

```bash
npm install
```

### 3.3 Build TypeScript

```bash
npm run build
```

### 3.4 Bootstrap CDK (First Time Only)

```bash
# Get your AWS Account ID
aws sts get-caller-identity --query Account --output text

# Bootstrap CDK (replace YOUR_ACCOUNT_ID with actual ID)
cdk bootstrap aws://YOUR_ACCOUNT_ID/us-east-1
```

**Example:**
```bash
cdk bootstrap aws://123456789012/us-east-1
```

### 3.5 Deploy Infrastructure

```bash
# Preview what will be created
cdk diff

# Deploy (this will create S3, CloudFront, EC2, etc.)
cdk deploy --all
```

**When prompted:**
- Type `y` and press Enter to approve

**This will take 5-10 minutes. You'll see outputs like:**
```
✅ PortfolioStack

Outputs:
PortfolioStack.FrontendBucketName = portfolio-frontend-123456789012-us-east-1
PortfolioStack.DistributionId = E1234567890ABC
PortfolioStack.DistributionDomainName = d1234567890.cloudfront.net
PortfolioStack.BackendInstanceId = i-1234567890abcdef0
PortfolioStack.BackendPublicIp = 54.123.45.67
PortfolioStack.SSHCommand = ssh -i your-key.pem ec2-user@54.123.45.67
```

**📝 IMPORTANT: Save these outputs! You'll need them!**

---

## STEP 4: Setup EC2 Instance

### 4.1 Get Your EC2 Key Pair

1. Go to AWS Console → EC2 → Key Pairs
2. If you don't have one, create new key pair
3. Download the `.pem` file
4. Save it securely (you'll need it to SSH)

**On Windows, you might need to convert .pem to .ppk using PuTTYgen**

### 4.2 Connect to EC2

**Windows (using Git Bash or WSL):**
```bash
# Change permissions
chmod 400 your-key.pem

# Connect (replace with your EC2 IP from CDK output)
ssh -i your-key.pem ec2-user@YOUR_EC2_IP
```

**Windows (using PuTTY):**
1. Open PuTTY
2. Host: `ec2-user@YOUR_EC2_IP`
3. Connection → SSH → Auth → Credentials
4. Browse and select your `.ppk` file
5. Click Open

### 4.3 Install Node.js and PM2 on EC2

Once connected to EC2, run:

```bash
# Update system
sudo yum update -y

# Install Node.js 18
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Verify installation
node --version
npm --version

# Install PM2 globally
sudo npm install -g pm2

# Install Git
sudo yum install -y git
```

### 4.4 Clone Your Repository

```bash
# Create app directory
mkdir -p ~/app
cd ~/app

# Clone your repository (replace with your GitHub repo URL)
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Navigate to project
cd react-resume-project
```

### 4.5 Setup Backend

```bash
# Go to backend directory
cd backend

# Install production dependencies
npm install --production

# Create .env file
nano .env
```

**In the nano editor, paste this (replace with your actual values):**

```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://portfolio-user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
FRONTEND_URL=https://YOUR_CLOUDFRONT_URL.cloudfront.net
```

**To save in nano:**
1. Press `Ctrl + O` (write out)
2. Press `Enter` (confirm filename)
3. Press `Ctrl + X` (exit)

### 4.6 Start Backend with PM2

```bash
# Go back to project root
cd ~/app/react-resume-project

# Start application
pm2 start ecosystem.config.js

# Check status
pm2 status

# View logs
pm2 logs portfolio-backend

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

**PM2 will output a command. Copy and run it!**

Example:
```bash
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u ec2-user --hp /home/ec2-user
```

### 4.7 Test Backend

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Should return: {"status":"OK","message":"Server is running"}
```

**If it works, your backend is running!** ✅

---

## STEP 5: Deploy Frontend

### 5.1 Go Back to Your Local Machine

Exit EC2 (type `exit` or close SSH session)

### 5.2 Build Frontend

```bash
# Go to frontend directory (on your local machine)
cd frontend

# Create production environment file
echo "VITE_API_URL=http://YOUR_EC2_IP:5000/api" > .env.production

# Replace YOUR_EC2_IP with the IP from CDK output
# Example:
# echo "VITE_API_URL=http://54.123.45.67:5000/api" > .env.production

# Install dependencies
npm install

# Build for production
npm run build
```

### 5.3 Deploy to S3

```bash
# Get your S3 bucket name from CDK output
# Example: portfolio-frontend-123456789012-us-east-1

aws s3 sync dist/ s3://YOUR_BUCKET_NAME --delete

# Replace YOUR_BUCKET_NAME with actual bucket name
# Example:
# aws s3 sync dist/ s3://portfolio-frontend-123456789012-us-east-1 --delete
```

### 5.4 Invalidate CloudFront Cache

```bash
# Get your Distribution ID from CDK output
# Example: E1234567890ABC

aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"

# Replace YOUR_DISTRIBUTION_ID with actual ID
# Example:
# aws cloudfront create-invalidation --distribution-id E1234567890ABC --paths "/*"
```

### 5.5 Test Your Frontend

Wait 2-3 minutes for CloudFront to update, then visit:
```
https://YOUR_DISTRIBUTION_DOMAIN.cloudfront.net
```

**Example:**
```
https://d1234567890.cloudfront.net
```

**Your portfolio should be live!** 🎉

---

## STEP 6: Update CORS Settings

### 6.1 Update Backend .env

```bash
# SSH back to EC2
ssh -i your-key.pem ec2-user@YOUR_EC2_IP

# Edit .env file
cd ~/app/react-resume-project/backend
nano .env
```

Update `FRONTEND_URL` to your CloudFront URL:
```env
FRONTEND_URL=https://d1234567890.cloudfront.net
```

Save and exit (Ctrl+O, Enter, Ctrl+X)

### 6.2 Restart Backend

```bash
cd ~/app/react-resume-project
pm2 restart portfolio-backend
```

---

## STEP 7: Setup GitHub Actions (CI/CD) - Optional but Recommended

### 7.1 Add GitHub Secrets

1. Go to your GitHub repository
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add each secret one by one:

**Required Secrets:**

| Secret Name | Value | How to Get |
|------------|-------|------------|
| `AWS_ACCESS_KEY_ID` | Your AWS access key | From AWS IAM → Users → Security Credentials |
| `AWS_SECRET_ACCESS_KEY` | Your AWS secret key | Same as above |
| `AWS_ACCOUNT_ID` | Your AWS account ID | Run: `aws sts get-caller-identity --query Account --output text` |
| `S3_BUCKET_NAME` | Your S3 bucket name | From CDK output |
| `CLOUDFRONT_DISTRIBUTION_ID` | Your CloudFront ID | From CDK output |
| `EC2_HOST` | Your EC2 IP address | From CDK output |
| `EC2_USERNAME` | `ec2-user` | Standard for Amazon Linux |
| `EC2_SSH_KEY` | Your private key content | Open `.pem` file, copy all content |
| `VITE_API_URL` | `http://YOUR_EC2_IP:5000/api` | Your EC2 IP |
| `MONGODB_URI` | Your MongoDB connection string | From MongoDB Atlas |

**Optional Secrets (if using custom domain):**
- `DOMAIN_NAME`: Your domain name
- `CERTIFICATE_ARN`: Your SSL certificate ARN

### 7.2 Push Code to Trigger Deployment

```bash
# On your local machine
git add .
git commit -m "Setup CI/CD"
git push origin main
```

GitHub Actions will automatically:
- ✅ Build frontend
- ✅ Deploy to S3
- ✅ Invalidate CloudFront
- ✅ Deploy backend to EC2

**Check Actions tab in GitHub to see deployment progress!**

---

## STEP 8: Test Everything

### 8.1 Test Frontend

1. Visit your CloudFront URL
2. Check all pages load correctly
3. Test dark mode toggle
4. Test navigation

### 8.2 Test Contact Form

1. Go to Contact page
2. Fill out the form
3. Submit
4. Check backend logs: `pm2 logs portfolio-backend`
5. Check MongoDB Atlas → Collections → contacts

### 8.3 Test Backend API

```bash
# Test health endpoint
curl http://YOUR_EC2_IP:5000/api/health

# Test contact endpoint
curl -X POST http://YOUR_EC2_IP:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","subject":"Test","message":"Test message"}'
```

---

## STEP 9: Security Hardening (Important!)

### 9.1 Restrict EC2 Security Group

1. Go to AWS Console → EC2 → Security Groups
2. Find your security group
3. Edit inbound rules
4. For port 5000, change source to CloudFront IP ranges only
5. Or restrict to your IP only

### 9.2 Enable MongoDB IP Whitelist

1. Go to MongoDB Atlas → Network Access
2. Remove `0.0.0.0/0`
3. Add only your EC2 IP address

### 9.3 Update Environment Variables

Make sure `.env` file on EC2 doesn't have sensitive data exposed.

---

## ✅ Verification Checklist

After deployment, verify:

- [ ] Frontend loads at CloudFront URL
- [ ] All pages work correctly
- [ ] Dark mode toggles
- [ ] Contact form submits successfully
- [ ] Backend API responds
- [ ] MongoDB connection works
- [ ] PM2 is running on EC2
- [ ] GitHub Actions deployment works (if setup)

---

## 🔧 Troubleshooting

### Frontend Not Loading

**Problem:** CloudFront shows error or blank page

**Solutions:**
1. Check S3 bucket policy allows public read
2. Verify CloudFront distribution is deployed (wait 5-10 minutes)
3. Clear browser cache
4. Check CloudFront error logs

### Backend Not Responding

**Problem:** API calls fail or timeout

**Solutions:**
1. SSH to EC2 and check: `pm2 status`
2. Check logs: `pm2 logs portfolio-backend`
3. Verify security group allows port 5000
4. Test locally: `curl http://localhost:5000/api/health`

### CORS Errors

**Problem:** Browser console shows CORS errors

**Solutions:**
1. Update `FRONTEND_URL` in backend `.env` to match CloudFront URL
2. Restart backend: `pm2 restart portfolio-backend`
3. Check CORS configuration in `backend/server.js`

### MongoDB Connection Failed

**Problem:** Backend can't connect to MongoDB

**Solutions:**
1. Check MongoDB connection string in `.env`
2. Verify IP whitelist in MongoDB Atlas
3. Check MongoDB username/password
4. Test connection string locally

### GitHub Actions Fails

**Problem:** CI/CD pipeline fails

**Solutions:**
1. Check all secrets are set correctly
2. Verify AWS credentials have proper permissions
3. Check GitHub Actions logs for specific error
4. Verify SSH key format is correct

---

## 📞 Need Help?

If you encounter issues:

1. Check the detailed guides:
   - `AWS_PLATFORM_SETUP.md` - Complete platform guide
   - `AWS_DEPLOYMENT_CHECKLIST.md` - Quick checklist
   - `DEPLOYMENT_QUICK_REFERENCE.md` - Command reference

2. Check AWS Console:
   - CloudWatch Logs for EC2
   - S3 bucket permissions
   - CloudFront distribution status

3. Common Commands:
   ```bash
   # Check PM2 status
   pm2 status
   
   # View logs
   pm2 logs
   
   # Restart backend
   pm2 restart portfolio-backend
   
   # Check CDK stacks
   cd infrastructure && cdk list
   ```

---

## 🎉 Congratulations!

Your MERN portfolio is now live on AWS! 

**Next Steps:**
- Setup custom domain (optional)
- Add SSL certificate (optional)
- Enable CloudWatch monitoring
- Setup automated backups

---

**Remember:** Save all important information:
- EC2 IP address
- S3 bucket name
- CloudFront distribution ID
- MongoDB connection string
- SSH key file


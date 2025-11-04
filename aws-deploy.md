# AWS Deployment Guide

This guide will help you deploy the MERN Portfolio application to AWS.

## Architecture Overview

- **Frontend (React)**: S3 + CloudFront
- **Backend (Express)**: EC2 + PM2
- **Database**: MongoDB Atlas

## Prerequisites

1. AWS Account with appropriate permissions
2. AWS CLI installed and configured
3. MongoDB Atlas cluster set up
4. Domain name (optional)

## Step 1: Deploy Frontend to S3 + CloudFront

### 1.1 Create S3 Bucket

```bash
aws s3 mb s3://your-portfolio-bucket-name
```

### 1.2 Configure S3 Bucket for Static Website Hosting

```bash
aws s3 website s3://your-portfolio-bucket-name \
  --index-document index.html \
  --error-document index.html
```

### 1.3 Update Bucket Policy

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-portfolio-bucket-name/*"
    }
  ]
}
```

### 1.4 Build and Deploy Frontend

```bash
cd frontend
npm install
npm run build
aws s3 sync dist/ s3://your-portfolio-bucket-name --delete
```

### 1.5 Create CloudFront Distribution

1. Go to CloudFront Console
2. Create Distribution
3. Origin: Your S3 bucket
4. Viewer Protocol: Redirect HTTP to HTTPS
5. Default Root Object: index.html
6. Create Distribution

### 1.6 Configure CloudFront Error Pages

Add error page for 404:
- HTTP Error Code: 404
- Response Page Path: /index.html
- HTTP Response Code: 200

## Step 2: Deploy Backend to EC2

### 2.1 Launch EC2 Instance

1. Go to EC2 Console
2. Launch Instance
3. Choose Ubuntu Server 22.04 LTS
4. Instance Type: t2.micro (or larger)
5. Configure Security Group:
   - SSH (22): Your IP
   - HTTP (80): 0.0.0.0/0
   - HTTPS (443): 0.0.0.0/0
   - Custom TCP (5000): 0.0.0.0/0 (or restrict to your IP)

### 2.2 Connect to EC2 Instance

```bash
ssh -i your-key.pem ubuntu@your-ec2-ip
```

### 2.3 Install Node.js and PM2

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx (optional, for reverse proxy)
sudo apt-get update
sudo apt-get install -y nginx
```

### 2.4 Clone and Setup Application

```bash
# Clone repository
git clone your-repo-url
cd react-resume-project

# Install dependencies
cd backend
npm install --production

# Create .env file
nano .env
# Add your MongoDB URI and other configs
```

### 2.5 Start Application with PM2

```bash
# From project root
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Follow the instructions provided
```

### 2.6 Configure Nginx (Optional)

Create `/etc/nginx/sites-available/portfolio`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## Step 3: Configure Environment Variables

### Backend (.env on EC2)

```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
FRONTEND_URL=https://your-cloudfront-url.cloudfront.net
```

### Frontend (Update API URL)

Update `frontend/src/pages/Contact.jsx` to use your backend URL:

```javascript
const response = await axios.post('https://your-api-domain.com/api/contact', formData)
```

Or set up environment variable in Vite config.

## Step 4: Update CORS in Backend

Make sure `FRONTEND_URL` in backend `.env` matches your CloudFront URL.

## Step 5: SSL Certificate (Optional but Recommended)

Use AWS Certificate Manager to get SSL certificate and attach to CloudFront distribution.

## Monitoring

### PM2 Monitoring

```bash
pm2 status
pm2 logs
pm2 monit
```

### CloudWatch

Set up CloudWatch logs for EC2 instance monitoring.

## Maintenance

### Update Application

```bash
# On EC2
git pull
cd backend
npm install --production
pm2 restart all
```

### Update Frontend

```bash
# Locally
cd frontend
npm run build
aws s3 sync dist/ s3://your-bucket-name --delete
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

## Cost Optimization

- Use S3 + CloudFront free tier (if applicable)
- Use EC2 t2.micro for small traffic
- Enable CloudFront caching
- Use MongoDB Atlas free tier for development

## Security Best Practices

1. Keep `.env` files secure
2. Use IAM roles instead of access keys
3. Enable CloudFront SSL
4. Restrict EC2 security groups
5. Regularly update dependencies
6. Use PM2 clustering for high availability
7. Enable MongoDB Atlas IP whitelist


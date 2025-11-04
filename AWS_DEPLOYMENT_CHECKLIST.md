# AWS Deployment Checklist

Follow these steps to deploy your MERN portfolio to AWS.

## 📋 Prerequisites

- [ ] AWS Account created
- [ ] AWS CLI installed and configured (`aws configure`)
- [ ] MongoDB Atlas cluster set up
- [ ] Git repository pushed to GitHub/GitLab

## 🎯 Quick Deployment Steps

### Part 1: Frontend Deployment (S3 + CloudFront)

#### Step 1: Create S3 Bucket
```bash
# Replace 'your-portfolio-bucket' with your unique bucket name
aws s3 mb s3://your-portfolio-bucket --region us-east-1
```

#### Step 2: Configure S3 Bucket
```bash
# Enable static website hosting
aws s3 website s3://your-portfolio-bucket \
  --index-document index.html \
  --error-document index.html
```

#### Step 3: Set Bucket Policy (Make it public)
1. Go to AWS Console → S3 → Your Bucket → Permissions
2. Edit Bucket Policy and paste:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-portfolio-bucket/*"
    }
  ]
}
```

#### Step 4: Build and Deploy Frontend
```bash
cd frontend
npm install
npm run build

# Deploy to S3
aws s3 sync dist/ s3://your-portfolio-bucket --delete

# Note: Update frontend/.env.production with your backend URL
# Create frontend/.env.production:
# VITE_API_URL=https://your-ec2-ip-or-domain.com/api
```

#### Step 5: Create CloudFront Distribution
1. Go to CloudFront Console → Create Distribution
2. Origin Domain: Select your S3 bucket
3. Viewer Protocol Policy: Redirect HTTP to HTTPS
4. Default Root Object: `index.html`
5. Create Distribution (takes 5-10 minutes)

#### Step 6: Configure CloudFront Error Pages
1. Go to CloudFront → Your Distribution → Error Pages
2. Create Custom Error Response:
   - HTTP Error Code: 404
   - Response Page Path: `/index.html`
   - HTTP Response Code: 200

---

### Part 2: Backend Deployment (EC2)

#### Step 7: Launch EC2 Instance
1. Go to EC2 Console → Launch Instance
2. Name: `portfolio-backend`
3. AMI: Ubuntu Server 22.04 LTS (Free tier eligible)
4. Instance Type: `t2.micro` (Free tier eligible)
5. Key Pair: Create new or select existing
6. Network Settings → Edit:
   - SSH (22): My IP
   - HTTP (80): Anywhere (0.0.0.0/0)
   - HTTPS (443): Anywhere (0.0.0.0/0)
   - Custom TCP (5000): Anywhere (0.0.0.0/0) - *or restrict to CloudFront IP*
7. Launch Instance

#### Step 8: Connect to EC2
```bash
# Download your key pair (.pem file)
# Change permissions
chmod 400 your-key.pem

# Connect (replace with your instance IP)
ssh -i your-key.pem ubuntu@YOUR_EC2_IP
```

#### Step 9: Setup EC2 Environment
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Git
sudo apt install -y git
```

#### Step 10: Clone and Setup Backend
```bash
# Clone your repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd react-resume-project

# Install backend dependencies
cd backend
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

Save (Ctrl+O, Enter, Ctrl+X)

#### Step 11: Start Backend with PM2
```bash
# From project root
cd /home/ubuntu/react-resume-project
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Copy and run the command it provides
```

#### Step 12: Verify Backend is Running
```bash
pm2 status
pm2 logs portfolio-backend
```

Test API:
```bash
curl http://localhost:5000/api/health
```

---

### Part 3: Update Frontend Configuration

#### Step 13: Update Frontend API URL
```bash
# On your local machine
cd frontend

# Create .env.production
echo "VITE_API_URL=http://YOUR_EC2_IP:5000/api" > .env.production

# Or use your domain if you set one up
# echo "VITE_API_URL=https://api.yourdomain.com/api" > .env.production

# Rebuild
npm run build

# Redeploy to S3
aws s3 sync dist/ s3://your-portfolio-bucket --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

---

### Part 4: Optional - Setup Nginx Reverse Proxy

#### Step 14: Install and Configure Nginx
```bash
# On EC2
sudo apt install -y nginx

# Create config
sudo nano /etc/nginx/sites-available/portfolio
```

Paste:
```nginx
server {
    listen 80;
    server_name your-domain.com;  # or your EC2 IP

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default

# Test config
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

---

## ✅ Verification Checklist

- [ ] Frontend accessible via CloudFront URL
- [ ] Backend API responding at `http://EC2_IP:5000/api/health`
- [ ] Contact form submits successfully
- [ ] Dark mode toggle works
- [ ] All pages load correctly
- [ ] MongoDB connection working

## 🔧 Troubleshooting

### Frontend not loading
- Check S3 bucket policy is public
- Verify CloudFront distribution is deployed
- Check browser console for errors

### Backend not responding
- Check EC2 security group allows port 5000
- Verify PM2 is running: `pm2 status`
- Check logs: `pm2 logs portfolio-backend`
- Test MongoDB connection

### CORS errors
- Update `FRONTEND_URL` in backend `.env` to match CloudFront URL
- Restart backend: `pm2 restart all`

## 💰 Estimated Monthly Cost

- **S3**: ~$0.50 (storage + requests)
- **CloudFront**: ~$1-5 (depending on traffic)
- **EC2 t2.micro**: Free tier or ~$8/month
- **MongoDB Atlas**: Free tier available
- **Total**: ~$0-15/month (with free tier)

## 🔐 Security Tips

1. Restrict EC2 security group to CloudFront IP ranges
2. Use environment variables, never commit secrets
3. Enable MongoDB Atlas IP whitelist
4. Use HTTPS (CloudFront provides this)
5. Regularly update dependencies

## 📚 Next Steps

- Setup custom domain (Route 53)
- Add SSL certificate (ACM)
- Setup monitoring (CloudWatch)
- Configure auto-scaling (if needed)
- Setup CI/CD pipeline

---

**Need help?** Check `aws-deploy.md` for detailed instructions.


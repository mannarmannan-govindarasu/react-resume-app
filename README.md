# MERN Stack Resume Portfolio

A modern, responsive portfolio website built with the MERN stack (MongoDB, Express, React, Node.js) featuring dark mode, animations, and a contact form.

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with dark mode support
- **Smooth Animations**: Framer Motion animations throughout
- **Contact Form**: Functional contact form with backend API
- **Toast Notifications**: User-friendly notifications using react-hot-toast
- **SEO Friendly**: Optimized for search engines
- **AWS Ready**: Pre-configured for AWS deployment

## 📋 Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios
- React Router
- Framer Motion
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB (Atlas)
- Express Validator
- Helmet (Security)
- CORS
- Rate Limiting

## 📁 Project Structure

```
mern-resume-portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Icon.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Projects.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contact.js
│   ├── server.js
│   ├── package.json
│   └── env.example
├── package.json
├── ecosystem.config.js
├── Dockerfile
├── deploy.sh
├── aws-deploy.md
└── README.md
```

## 🛠️ Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd react-resume-project
```

### Step 2: Install Dependencies

```bash
# Install root dependencies
npm install

# Install all dependencies (frontend + backend)
npm run install:all
```

Or manually:

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### Step 3: Environment Setup

#### Backend
Create a `.env` file in the `backend` directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:3000
```

**Note**: Replace `username`, `password`, and `cluster` with your MongoDB Atlas credentials.

#### Frontend
The frontend is configured to proxy API requests to `http://localhost:5000` in development mode.

### Step 4: Run the Application

#### Development Mode (Runs both frontend and backend)

```bash
npm run dev
```

Or run separately:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📝 Available Scripts

### Root Level
- `npm run dev` - Runs both frontend and backend concurrently
- `npm run build` - Builds the frontend for production
- `npm run install:all` - Installs all dependencies

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

## 🎨 Pages

1. **Home** - Landing page with introduction and contact information
2. **About** - Professional summary and education
3. **Skills** - Technical skills organized by category
4. **Experience** - Work experience timeline
5. **Projects** - Selected projects with details
6. **Contact** - Contact form and information

## 🔒 Security Features

- Helmet.js for security headers
- CORS configuration
- Rate limiting (100 requests per 15 minutes)
- Input validation with express-validator
- MongoDB injection prevention
- Environment variable protection

## 🚀 Deployment

### Complete AWS Platform Setup (Recommended)

**New!** Automated infrastructure deployment with AWS CDK and CI/CD.

Quick start:
```bash
./setup-aws-platform.sh
```

This creates:
- ✅ Complete AWS infrastructure (S3, CloudFront, EC2, VPC)
- ✅ Automated CI/CD pipeline (GitHub Actions)
- ✅ Production-ready setup

See [AWS_PLATFORM_SETUP.md](./AWS_PLATFORM_SETUP.md) for complete guide.

### Manual AWS Deployment

See [aws-deploy.md](./aws-deploy.md) for detailed manual AWS deployment instructions.

Quick deployment steps:

1. **Frontend (S3 + CloudFront)**
   ```bash
   cd frontend
   npm run build
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

2. **Backend (EC2 + PM2)**
   ```bash
   # On EC2 instance
   pm2 start ecosystem.config.js
   pm2 save
   ```

### Docker Deployment

```bash
docker build -t portfolio-app .
docker run -p 5000:5000 --env-file backend/.env portfolio-app
```

## 📧 Contact API

### POST /api/contact

Submit a contact form message.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry",
  "message": "Hello, I'm interested in your work."
}
```

**Response:**
```json
{
  "message": "Contact message received successfully",
  "data": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry"
  }
}
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] All pages load correctly
- [ ] Dark mode toggle works
- [ ] Contact form submits successfully
- [ ] Form validation works
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Navigation works on all pages
- [ ] Animations work smoothly

## 📄 License

MIT License

## 👤 Author

**Mannarmannan G**

- Email: mannar4290@gmail.com
- Phone: +91 8072477684
- Location: Thanjavur, Tamilnadu, India

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- All open-source contributors

---

Made with ❤️ using the MERN stack


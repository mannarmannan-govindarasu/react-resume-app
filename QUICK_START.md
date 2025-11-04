# Quick Start Guide

Get your MERN portfolio up and running in 5 minutes!

## Prerequisites Checklist

- [ ] Node.js v18+ installed
- [ ] npm or yarn installed
- [ ] MongoDB Atlas account (free tier works)

## Step-by-Step Setup

### 1. Install Dependencies (2 minutes)

```bash
# Clone or navigate to project
cd react-resume-project

# Install all dependencies
npm run install:all
```

### 2. Setup MongoDB Atlas (3 minutes)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist your IP (or use `0.0.0.0/0` for development)
5. Get your connection string

### 3. Configure Backend (.env file)

Create `backend/.env` file:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:3000
```

**Replace:**
- `username` with your MongoDB username
- `password` with your MongoDB password
- `cluster` with your cluster name

### 4. Start the Application

```bash
# Start both frontend and backend
npm run dev
```

Or separately:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 5. Open in Browser

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Test the Application

1. ✅ Navigate through all pages (Home, About, Skills, Experience, Projects, Contact)
2. ✅ Toggle dark mode (top right)
3. ✅ Submit the contact form
4. ✅ Check backend logs for contact submission
5. ✅ Verify data in MongoDB Atlas

## Troubleshooting

### Port Already in Use

```bash
# Change port in backend/.env
PORT=5001

# Update frontend vite.config.js proxy target
target: 'http://localhost:5001'
```

### MongoDB Connection Error

- Check your connection string in `.env`
- Verify IP whitelist in MongoDB Atlas
- Check username/password

### Frontend Not Loading

- Check if backend is running
- Verify proxy settings in `vite.config.js`
- Clear browser cache

### Contact Form Not Working

- Check browser console for errors
- Verify backend is running
- Check MongoDB connection
- Verify CORS settings in backend

## Next Steps

- Customize resume information in page components
- Update styling in `tailwind.config.js`
- Add your own projects
- Deploy to AWS (see `aws-deploy.md`)

## Need Help?

- Check `README.md` for detailed documentation
- Review `aws-deploy.md` for deployment
- Check `FOLDER_TREE.md` for project structure

Happy coding! 🚀


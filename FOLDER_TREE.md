# Project Folder Structure

```
react-resume-project/
│
├── frontend/                          # React Frontend Application
│   ├── public/                        # Static assets (if any)
│   ├── src/
│   │   ├── components/                # Reusable React components
│   │   │   ├── Navbar.jsx            # Navigation bar component
│   │   │   └── Icon.jsx              # Icon components (SVG)
│   │   ├── config/                    # Configuration files
│   │   │   └── axios.js               # Axios API configuration
│   │   ├── pages/                     # Page components
│   │   │   ├── Home.jsx              # Home/Landing page
│   │   │   ├── About.jsx             # About page
│   │   │   ├── Skills.jsx            # Skills page
│   │   │   ├── Experience.jsx        # Experience page
│   │   │   ├── Projects.jsx          # Projects page
│   │   │   └── Contact.jsx            # Contact page with form
│   │   ├── App.jsx                    # Main App component with routing
│   │   ├── main.jsx                   # React entry point
│   │   └── index.css                  # Global styles with Tailwind
│   ├── index.html                     # HTML template
│   ├── package.json                   # Frontend dependencies
│   ├── vite.config.js                 # Vite configuration
│   ├── tailwind.config.js             # Tailwind CSS configuration
│   ├── postcss.config.js              # PostCSS configuration
│   └── .gitignore                     # Frontend gitignore
│
├── backend/                           # Node.js/Express Backend
│   ├── models/                        # MongoDB Mongoose models
│   │   └── Contact.js                 # Contact model schema
│   ├── routes/                        # API routes
│   │   └── contact.js                 # Contact API routes
│   ├── middleware/                    # Custom middleware (if any)
│   ├── server.js                      # Express server entry point
│   ├── package.json                   # Backend dependencies
│   ├── env.example                    # Environment variables example
│   └── .gitignore                     # Backend gitignore
│
├── node_modules/                      # Root dependencies (concurrently)
├── package.json                       # Root package.json with scripts
├── ecosystem.config.js                # PM2 configuration for production
├── Dockerfile                         # Docker configuration
├── .dockerignore                      # Docker ignore file
├── deploy.sh                          # Deployment script
├── aws-deploy.md                      # AWS deployment guide
├── README.md                          # Project documentation
├── FOLDER_TREE.md                     # This file
└── .gitignore                         # Root gitignore

```

## Key Files Explained

### Frontend
- **src/App.jsx**: Main application component with routing and dark mode logic
- **src/pages/**: All page components (Home, About, Skills, Experience, Projects, Contact)
- **src/components/**: Reusable components (Navbar, Icons)
- **vite.config.js**: Vite bundler configuration with proxy for API calls
- **tailwind.config.js**: Tailwind CSS theme and animation configuration

### Backend
- **server.js**: Express server setup with middleware and routes
- **routes/contact.js**: Contact form API endpoint with validation
- **models/Contact.js**: MongoDB schema for contact messages
- **env.example**: Template for environment variables

### Root
- **package.json**: Root scripts to run both frontend and backend
- **ecosystem.config.js**: PM2 configuration for production deployment
- **Dockerfile**: Multi-stage Docker build for containerization
- **deploy.sh**: AWS deployment automation script
- **aws-deploy.md**: Comprehensive AWS deployment documentation

## Build Outputs

After building, the following directories will be created:
- `frontend/dist/`: Production build of React app
- `backend/node_modules/`: Backend dependencies
- `frontend/node_modules/`: Frontend dependencies


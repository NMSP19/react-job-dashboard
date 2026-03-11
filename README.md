# React Job Search Dashboard

## Overview
A modern, responsive React dashboard for tracking job applications, managing saved positions, and analyzing job market trends. Built with React 18, TypeScript, Tailwind CSS, and Chart.js for interactive data visualization.

**Key Features**: Real-time job filtering, application tracking, visual analytics, saved jobs, and persistent local storage.

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, HeadlessUI
- **State Management**: React Context API + useReducer
- **Charts**: Chart.js, Recharts
- **HTTP Client**: Axios
- **Testing**: Vitest, React Testing Library
- **Build**: Vite, npm
- **DevOps**: GitHub Actions, Netlify deployment

## Features
- ✅ Job listing with advanced filters (location, salary, level)
- ✅ Application tracking (applied, interviewed, offered, rejected)
- ✅ Save favorite jobs for later review
- ✅ Dashboard analytics (application trends, success rates)
- ✅ Company research and salary insights
- ✅ Interview preparation tracker
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark mode support
- ✅ Data persistence with localStorage
- ✅ Real-time search and filtering
- ✅ Interactive charts and visualizations

## Quick Start

### Prerequisites
- Node.js 18+ and npm 9+
- Git

### Installation

```bash
# Clone repository
git clone https://github.com/nmsaipraneetha/react-job-dashboard.git
cd react-job-dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development
```bash
# Start development server
npm run dev

# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Format code
npm run format
```

## Project Structure
```
react-job-dashboard/
├── src/
│   ├── components/
│   │   ├── JobCard.tsx            # Individual job listing component
│   │   ├── JobFilter.tsx          # Filter controls
│   │   ├── JobList.tsx            # Job listings container
│   │   ├── Dashboard.tsx          # Main dashboard layout
│   │   ├── Charts/
│   │   │   ├── ApplicationTrend.tsx
│   │   │   ├── SuccessRate.tsx
│   │   │   └── SalaryDistribution.tsx
│   │   └── Navbar.tsx             # Navigation bar
│   ├── pages/
│   │   ├── JobSearch.tsx
│   │   ├── Applications.tsx
│   │   ├── SavedJobs.tsx
│   │   └── Analytics.tsx
│   ├── hooks/
│   │   ├── useJobs.ts
│   │   ├── useFilter.ts
│   │   └── useStorage.ts
│   ├── context/
│   │   ├── JobContext.tsx
│   │   └── FilterContext.tsx
│   ├── types/
│   │   ├── job.ts
│   │   └── application.ts
│   ├── utils/
│   │   ├── api.ts
│   │   ├── filters.ts
│   │   └── formatting.ts
│   ├── styles/
│   │   └── global.css
│   ├── App.tsx
│   └── main.tsx
├── public/
├── tests/
│   ├── components/
│   └── hooks/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## Key Components

### JobCard Component
Displays individual job listing with:
- Company name and logo
- Position title and description
- Salary range
- Location (remote, hybrid, on-site)
- Save/apply buttons
- Tags for skills and requirements

### Dashboard
- Overview statistics (total applications, success rate)
- Application timeline
- Salary distribution chart
- Company insights

### Filters
- Location (with autocomplete)
- Salary range (slider)
- Job level (entry, mid, senior)
- Job type (full-time, contract, etc.)
- Industry/category
- Remote options

## API Integration
The dashboard can integrate with job APIs:
- **JSearch API** (Rapid API)
- **Adzuna API**
- **Custom backend** (Node/Express)

Example API structure:
```javascript
// Get jobs with filters
GET /api/jobs?location=Austin&minSalary=80000&level=senior

// Save job
POST /api/saved-jobs
{ jobId: "123", userId: "user1" }

// Track application
POST /api/applications
{ jobId: "123", status: "applied", date: "2026-03-11" }
```

## State Management
Using React Context API with useReducer:
```javascript
const [jobs, dispatch] = useReducer(jobReducer, initialState);

// Actions: ADD_JOB, UPDATE_JOB, DELETE_JOB, SAVE_JOB, etc.
```

## Charts & Visualizations
- **Application Trend**: Line chart showing weekly/monthly applications
- **Success Rate**: Pie chart of application outcomes
- **Salary Distribution**: Histogram of salary ranges by level
- **Company Overview**: Bar chart of applications by company

## Data Persistence
- Jobs and applications stored in localStorage
- Saved jobs synced to localStorage
- Export/import functionality for data backup

## Performance Optimizations
- Code splitting with React.lazy()
- Memoization of expensive components
- Virtualized lists for large job listings
- Debounced search filters
- Lazy loading of images

## Responsive Design
- Mobile-first approach
- Breakpoints: 640px (sm), 1024px (lg), 1280px (xl)
- Touch-friendly UI elements
- Optimized for slow networks

## Testing
```bash
# Unit tests for components
npm run test

# E2E tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

## Deployment

### Deploy to Netlify
```bash
# Optimize build
npm run build

# Deploy
netlify deploy --prod
```

### Deploy to Vercel
```bash
vercel deploy
```

## Environment Variables
```env
VITE_API_URL=http://localhost:3000/api
VITE_JOB_API_KEY=your_api_key_here
VITE_ENVIRONMENT=development
```

## Future Improvements
- [ ] Backend API integration for job data
- [ ] User authentication and profiles
- [ ] Email notifications for new jobs
- [ ] Interview scheduler integration
- [ ] Resume builder
- [ ] Salary negotiation guide
- [ ] Company reviews integration
- [ ] Advanced analytics (success rates by industry, etc.)
- [ ] Mobile app (React Native)
- [ ] AI-powered job recommendations

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility
- WCAG 2.1 Level AA compliance
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Screen reader friendly

## License
MIT License - See LICENSE file for details

## Contact
**Author**: Sai Praneetha Nissankararao  
**Email**: nmsaipraneetha@gmail.com  
**GitHub**: [@nmsaipraneetha](https://github.com/nmsaipraneetha)

---

**Last Updated**: March 2026  
**Status**: Active | **Contributions**: Welcome

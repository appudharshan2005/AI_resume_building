# 🚀 AI Resume Builder — Powered by Google Gemini

A full-featured AI-powered resume builder using React and the **free** Gemini 1.5 Flash model.

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 AI Summary Generator | Auto-write professional summaries with Gemini |
| ✨ Bullet Point Enhancer | Improve job descriptions with strong action verbs |
| 🎯 ATS Score Analyzer | Match your resume to any job description |
| 🎨 Template Recommender | AI picks the best template for your profile |
| ⚡ Skill Suggestions | Discover missing skills for your target role |
| 🔧 Job Tailoring Tips | Get specific advice for each job application |
| 🚀 AI Project Descriptions | Auto-generate project summaries |
| 📄 5 Templates | Modern, Classic, Creative, Minimal, Executive |
| 📥 PDF Export | Download print-ready PDF |

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 16+ and npm

### Step 1: Install dependencies
```bash
npm install
```

### Step 2: Get your FREE Gemini API Key
1. Go to https://aistudio.google.com/apikey
2. Sign in with your Google account
3. Click "Create API Key" — it's completely free!

### Step 3: Set up environment variable
```bash
cp .env.example .env
```
Then open `.env` and replace:
```
REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
```

### Step 4: Start the app
```bash
npm start
```
The app opens at **http://localhost:3000** 🎉

## 📁 Project Structure

```
ai-resume-builder/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── forms/
│   │   │   ├── PersonalInfoForm.js    # Name, contact, job title
│   │   │   ├── SummaryForm.js         # AI summary generator
│   │   │   ├── ExperienceForm.js      # Work history + AI bullet enhancer
│   │   │   ├── EducationForm.js       # Academic background
│   │   │   ├── SkillsForm.js          # Skills + AI suggestions
│   │   │   ├── ProjectsForm.js        # Projects + AI descriptions
│   │   │   └── CertificationsForm.js  # Certifications
│   │   ├── preview/
│   │   │   └── ResumePreview.js       # Live preview component
│   │   ├── templates/
│   │   │   ├── ModernTemplate.js      # Two-column modern design
│   │   │   ├── ClassicTemplate.js     # Traditional single-column
│   │   │   ├── MinimalTemplate.js     # Clean timeline layout
│   │   │   ├── CreativeTemplate.js    # Dark sidebar design
│   │   │   └── ExecutiveTemplate.js   # Premium gold accents
│   │   └── ui/
│   │       ├── TemplateSelector.js    # Template picker + AI recommend
│   │       ├── ATSAnalyzer.js         # ATS score checker
│   │       └── TailorResume.js        # Job-specific tailoring tips
│   ├── pages/
│   │   ├── LandingPage.js             # Home/marketing page
│   │   └── BuilderPage.js             # Main builder with sidebar
│   ├── utils/
│   │   ├── gemini.js                  # All Gemini AI functions
│   │   ├── ResumeContext.js           # Global state management
│   │   └── pdfExport.js               # PDF download utility
│   ├── styles/
│   │   └── global.css                 # Design system & global styles
│   ├── App.js                         # Router + layout
│   └── index.js                       # Entry point
├── .env.example                       # Environment template
├── package.json
└── README.md
```

## 🎨 Templates

- **Modern** — Two-column, colored header. Best for tech/creative roles
- **Classic** — Traditional serif layout. Works for any industry
- **Minimal** — Timeline grid. Perfect for designers & minimalists
- **Creative** — Dark sidebar with gradient accents. Stands out
- **Executive** — Gold-accent premium design. For senior roles

## 🤖 AI Features (Gemini 1.5 Flash)

All AI features use `gemini-1.5-flash` — Gemini's free, fast model.

- `generateSummary()` — Professional summary from profile data
- `enhanceBullet()` — Transform weak bullets into impactful achievements
- `recommendTemplate()` — Profile-based template recommendation
- `analyzeATS()` — Resume vs job description ATS scoring
- `suggestSkills()` — Missing skills for your target role
- `tailorResume()` — Job-specific customization tips
- `generateProjectDesc()` — AI project descriptions from name + tech stack

## 📋 Commands

```bash
npm start      # Start development server (localhost:3000)
npm run build  # Build for production
```

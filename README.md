# Brainwave - AI-Powered Learning Platform

Transform YouTube videos into structured knowledge with AI-powered note generation and flashcards.

## 🚀 Features

- **Subject Selection**: Choose from Philosophy, Biology, or History
- **Dashboard Metrics**: Track your learning progress with detailed statistics
- **YouTube Integration**: Upload videos for AI analysis
- **Progress Tracking**: Monitor fully understood, partially understood, and not understood notes
- **Beautiful UI**: Modern design with Tailwind CSS and Framer Motion animations

## 📦 Tech Stack

- **React 18** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Vite** - Build tool

## 🛠️ Installation

1. Install dependencies:
```bash
cd brainwave
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
brainwave/
├── src/
│   ├── components/
│   │   ├── SyllabusCard.jsx      # Subject selection cards
│   │   ├── MetricCard.jsx        # Dashboard metric cards
│   │   └── YoutubeUploadForm.jsx # Video upload form
│   ├── pages/
│   │   ├── HomePage.jsx          # Landing page
│   │   ├── SyllabusPage.jsx      # Subject selection page
│   │   └── DashboardPage.jsx     # Subject dashboard
│   ├── lib/
│   │   └── mockData.js           # Mock data for syllabi and stats
│   ├── App.jsx                   # Main app with routing
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎯 Usage

1. **Home Page**: Click "Get Started" to begin
2. **Syllabus Selection**: Choose a subject (Philosophy, Biology, or History)
3. **Dashboard**: View your progress metrics and upload YouTube videos
4. **Upload Videos**: Paste a YouTube URL and click "Upload" (currently logs to console)

## 🎨 Customization

### Adding New Subjects

Edit `src/lib/mockData.js`:

```javascript
export const syllabi = [
  { 
    id: "your-subject", 
    name: "Your Subject",
    description: "Description here",
    icon: "🎓",
    color: "from-blue-500 to-blue-600"
  },
  // ... existing subjects
];
```

### Modifying Stats

Update the `getMockStats` function in `src/lib/mockData.js` to add stats for new subjects.

## 📝 Notes

- This is a prototype using mock data
- No backend or database integration
- YouTube upload currently logs to console only
- All data is stored in `src/lib/mockData.js`

## 🔮 Future Enhancements

- Real backend integration
- Actual YouTube video processing
- User authentication
- Database for storing notes and progress
- Flashcard generation and review system
- Spaced repetition algorithm

## 📄 License

MIT

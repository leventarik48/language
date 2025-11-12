# 🌍 PolyGlot Learn - Language Learning Platform

A modern, interactive language learning web application supporting German, English, Dutch, and Finnish from A1 to B2 levels. Built with React and featuring beautiful Wada Sanzo-inspired color palettes.

## ✨ Features

### 📚 Four Languages
- 🇩🇪 German (Deutsch)
- 🇬🇧 English
- 🇳🇱 Dutch (Nederlands)
- 🇫🇮 Finnish (Suomi)

### 📊 CEFR Levels
- **A1** - Beginner: Basic phrases and everyday expressions
- **A2** - Elementary: Simple conversations and routine tasks
- **B1** - Intermediate: Main points on familiar matters
- **B2** - Upper Intermediate: Complex texts and abstract topics

### 🎯 Exercise Types

1. **📝 Fill in the Blank**
   - Test grammar and vocabulary with contextual exercises
   - Multiple choice options
   - Instant feedback

2. **🔤 Word Combination**
   - Build sentences by arranging words in correct order
   - Drag-and-drop interface
   - Translation hints provided

3. **✍️ Writing Practice**
   - Improve writing skills with guided prompts
   - Example sentences provided
   - Word count tracking

4. **🎤 Speaking Exercises**
   - Practice pronunciation and speaking fluency
   - Record and playback functionality
   - Helpful pronunciation tips

### 🎨 Wada Sanzo Color Palettes

The application features five beautiful themes inspired by Wada Sanzo's traditional Japanese color combinations:

- **Sakura (Cherry Blossom)** - Soft pink and lavender tones
- **Sora (Sky)** - Calming sky blue and sand colors
- **Mori (Forest)** - Natural sage green and beige
- **Yuyake (Sunset)** - Warm coral and dusty blue
- **Umi (Ocean)** - Ocean blue with coral accents

### 💰 Monetization

Built-in ad spaces for revenue generation:
- Banner ads (728x90 / 970x90)
- Sidebar ads (300x250 / 300x600)
- Responsive ad placement
- Ready for Google AdSense integration

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd language
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 📁 Project Structure

```
language/
├── src/
│   ├── components/
│   │   ├── exercises/
│   │   │   ├── FillInBlank.jsx
│   │   │   ├── WordCombination.jsx
│   │   │   ├── Writing.jsx
│   │   │   ├── Speaking.jsx
│   │   │   └── Exercise.css
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Header.css
│   │   │   ├── AdSpace.jsx
│   │   │   └── AdSpace.css
│   │   ├── Lesson.jsx
│   │   └── Lesson.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── LessonPage.jsx
│   │   └── LessonPage.css
│   ├── data/
│   │   └── languages.js
│   ├── styles/
│   │   ├── colors.js
│   │   └── global.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
├── package.json
└── README.md
```

## 🎨 Customization

### Adding New Languages

1. Edit `src/data/languages.js`
2. Add language metadata in the `languages` object
3. Add lesson data in the `lessons` object for each level (A1, A2, B1, B2)

### Adding New Color Themes

1. Edit `src/styles/colors.js`
2. Add a new theme to the `wadaSanzoThemes` object
3. Update the theme selector in `src/components/layout/Header.jsx`

### Adding More Exercises

Each lesson can contain exercises for all four types:
- `fillInBlank`: Array of fill-in-the-blank exercises
- `wordCombination`: Array of word arrangement exercises
- `writing`: Array of writing prompts
- `speaking`: Array of speaking exercises

## 💻 Technologies Used

- **React** - UI framework
- **Vite** - Build tool and development server
- **CSS3** - Styling with CSS custom properties
- **JavaScript (ES6+)** - Programming language

## 🎯 Key Components

### Exercise Components
- **FillInBlank** - Multiple choice fill-in-the-blank exercises
- **WordCombination** - Sentence building from shuffled words
- **Writing** - Free-text writing with prompts
- **Speaking** - Recording and playback practice

### Layout Components
- **Header** - Navigation with language/theme selection
- **AdSpace** - Configurable advertising spaces
- **Home** - Landing page with level selection
- **LessonPage** - Individual lesson view with exercises

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🔮 Future Enhancements

- User authentication and progress tracking
- More languages (Spanish, French, Italian, etc.)
- Audio pronunciation guides
- Spaced repetition algorithm
- Achievements and gamification
- Social features (forums, study groups)
- Mobile app version

## 📄 License

This project is open source and available for educational purposes.

## 👥 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

## 🙏 Credits

- Color palettes inspired by Wada Sanzo's traditional Japanese color dictionary
- Language learning content structured following CEFR guidelines

## 📞 Support

For questions or support, please open an issue in the repository.

---

Built with ❤️ for language learners worldwide

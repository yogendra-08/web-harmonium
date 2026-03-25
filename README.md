# 🎵 Web Harmonium

A beautiful, fully-functional digital harmonium built with Next.js and Web Audio API. Experience the authentic sounds of Indian classical music in your browser.

## ✨ Features

- **🎹 Realistic Harmonium Interface** - White and black keys with Indian note labels (Sa Re Ga Ma Pa Dha Ni)
- **⌨️ Multiple Input Methods** - Play using keyboard, mouse, or touch
- **🎵 Web Audio API** - High-quality synthesized harmonium sounds
- **🎛️ Advanced Controls** - Volume, reverb, octave, transpose, and sustain effects
- **📱 Responsive Design** - Works perfectly on desktop and mobile devices
- **🌙 Beautiful UI** - Modern, clean interface with smooth animations
- **🚀 Production Ready** - Optimized for deployment on Netlify

## 🎮 How to Play

### Keyboard Controls
- **White Keys:** `Q W E R T Y U I O P`
- **Black Keys:** `1 2 3 4 5`
- Use multiple keys simultaneously for chords

### Mouse/Touch
- Click or tap any key to play
- Supports multi-touch for mobile devices

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Modern styling
- **Web Audio API** - Sound synthesis
- **No Backend Required** - Fully client-side

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd web-harmonium
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

The app builds to static files in the `out/` directory, ready for deployment.

## 🌐 Deployment

### Netlify (Recommended)

1. Push your code to a Git repository
2. Connect your repository to Netlify
3. Netlify will automatically detect the Next.js app and deploy it

The included `netlify.toml` file is pre-configured for optimal deployment.

### Manual Deployment

1. Build the app:
```bash
npm run build
```

2. Deploy the `out/` directory to any static hosting service

## 🎛️ Features Explained

### Audio Controls
- **Volume**: Adjust the master volume (0-100%)
- **Reverb**: Add atmospheric reverb effect
- **Sustain**: Extend note duration for smoother playing
- **Octave**: Change the pitch range (1-7 octaves)
- **Transpose**: Shift all notes up or down (-12 to +12 semitones)

### Note System
- **Western Notation**: C, D, E, F, G, A, B with sharps
- **Indian Notation**: Sa, Re, Ga, Ma, Pa, Dha, Ni with komal/shuddha variations
- **Two Octaves**: Full range covering two octaves for complex melodies

## 🎯 Architecture

```
src/
├── app/
│   └── page.tsx          # Main application component
├── components/
│   ├── Keyboard.tsx      # Piano keyboard layout
│   ├── Key.tsx          # Individual key component
│   └── Controls.tsx     # Audio control panel
└── lib/
    ├── audioEngine.ts   # Web Audio API management
    └── noteMap.ts       # Note frequencies and mappings
```

## 🔧 Customization

### Adding New Sounds
Edit `src/lib/audioEngine.ts` to modify the oscillator type or add sample-based sounds.

### Changing Key Mappings
Update `src/lib/noteMap.ts` to customize keyboard mappings.

### Styling
Modify Tailwind classes in components or extend the theme in `tailwind.config.js`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎵 Acknowledgments

- Inspired by traditional Indian harmonium instruments
- Built with modern web technologies for accessibility
- Web Audio API for high-quality sound synthesis

---

**Enjoy playing beautiful music! 🎵**

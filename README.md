<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# M.A.V.E.R.I.C.K.
**Marvel Animated Verse & Entity Resource for Ideation & Creative Kickstart**

[![Build Status](https://github.com/GizzZmo/Marvel-Universe-Idea-Creator-Tool/workflows/CI/badge.svg)](https://github.com/GizzZmo/Marvel-Universe-Idea-Creator-Tool/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![Angular](https://img.shields.io/badge/Angular-21.0.0-red)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue)](https://www.typescriptlang.org/)

A GenAI-powered dashboard for creating Marvel-themed characters, plots, styles, and multimedia assets using Google's Gemini AI.

</div>

---

## 🚀 Features

M.A.V.E.R.I.C.K. is a comprehensive creative tool that leverages AI to help you generate Marvel Universe content:

- **🦸 Character Generator**: Create detailed character concepts with backstories and visual descriptions
- **📖 Plot Outliner**: Generate story arcs and plot points with heroes, villains, and themes
- **🎨 Visual Style Generator**: Define artistic styles and aesthetic directions
- **🕵️ Intelligence Reports**: Get detailed character intel including aliases, powers, and base of operations
- **🖼️ Concept Art**: Generate AI-powered visual concept art for characters and scenes
- **📚 Comic Strip Creator**: Create multi-panel comic strips with customizable styles
- **🎬 Video Shot Generator**: Generate cinematic video shots in multiple formats
- **📕 Full Comic Book Generator**: Create complete comic books with covers, pages, and back covers

### Key Capabilities

- **Preset System**: Save and load your favorite configurations
- **Multiple Output Formats**: Export as JSON, images, videos, or PDF
- **Real-time Generation**: Watch as your content is generated in real-time
- **Customizable Styles**: Choose from classic Kirby, modern digital, noir, watercolor, and pixel art styles
- **Interactive UI**: Terminal-style interface with cyberpunk aesthetics

---

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Development](#development)
- [Building](#building)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgments](#acknowledgments)

---

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Google Gemini API Key** - [Get your API key](https://ai.google.dev/)

---

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/GizzZmo/Marvel-Universe-Idea-Creator-Tool.git
   cd Marvel-Universe-Idea-Creator-Tool
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```bash
   touch .env.local
   ```
   
   Add your Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

---

## 🔧 Configuration

### Environment Variables

The application requires the following environment variable:

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |

### Customization

You can customize various aspects of the application:

- **Marvel Data**: Edit `src/data/marvel-data.ts` to modify heroes, villains, and themes
- **Presets**: Add system presets in `src/data/marvel-presets.ts`
- **Styles**: Modify `src/app.component.ts` to add new comic strip styles
- **Panel Options**: Change available panel counts in the component

---

## 🎮 Usage

### Running Locally

1. **Start the development server**
   ```bash
   npm run dev
   ```

2. **Open your browser**
   
   Navigate to `http://localhost:3000`

3. **Start Creating!**
   
   - Select a tab (Character, Plot, Style, etc.)
   - Fill in the prompts
   - Click "GENERATE_BLUEPRINT"
   - View your generated content in the output panel

### Using Presets

1. Click the **PRESETS_DB** button in the header
2. Browse available presets filtered by current tab
3. Click on a preset to load it
4. Generate using the preset configuration

### Saving Custom Presets

1. Configure your desired inputs
2. Click **SAVE AS PRESET**
3. Enter a name for your preset
4. Your preset will be saved to local storage

### Generating a Full Comic Book

1. Switch to the **FULL_COMIC** tab
2. Enter your comic story concept
3. Click **GENERATE_BLUEPRINT** to create the script
4. Review the script in the output panel
5. Click **INITIALIZE VISUALIZERS** to generate all images
6. Wait for the generation to complete (progress bar shows status)
7. Download the complete comic as PDF

---

## 📁 Project Structure

```
Marvel-Universe-Idea-Creator-Tool/
├── .github/                  # GitHub workflows and configurations
│   └── workflows/           # CI/CD workflow definitions
├── src/                     # Source code
│   ├── app.component.ts    # Main application component
│   ├── models/             # TypeScript models and interfaces
│   ├── services/           # Angular services (Gemini API)
│   └── data/               # Static data (heroes, villains, presets)
├── index.html              # HTML entry point
├── index.tsx               # TypeScript entry point
├── angular.json            # Angular configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
├── README.md               # This file
├── CONTRIBUTING.md         # Contribution guidelines
├── CODE_OF_CONDUCT.md      # Code of conduct
└── LICENSE                 # License information
```

---

## 🛠️ Development

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

### Technology Stack

- **Framework**: Angular 21.0.0
- **Language**: TypeScript 5.8.2
- **AI Integration**: Google Gemini API (@google/genai)
- **Styling**: Tailwind CSS
- **Build Tool**: Angular CLI with Vite

### Code Style

This project follows standard Angular and TypeScript conventions:

- Use TypeScript strict mode
- Follow Angular style guide
- Use signals for reactive state management
- Standalone components architecture
- OnPush change detection strategy

---

## 🏗️ Building

### Production Build

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Build Configuration

- **Output hashing**: Enabled for cache busting
- **Optimization**: Enabled in production
- **Source maps**: Generated in development mode

---

## 🤝 Contributing

We welcome contributions! Please see our [CONTRIBUTING.md](CONTRIBUTING.md) for details on:

- Code of Conduct
- Development process
- Submitting pull requests
- Reporting bugs
- Suggesting enhancements

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Google Gemini AI** for providing the generative AI capabilities
- **Marvel Comics** for the inspiration (this is a fan project, not affiliated with Marvel)
- **Angular Team** for the amazing framework
- **Open Source Community** for various libraries and tools

---

## 🔗 Links

- **AI Studio App**: https://ai.studio/apps/drive/1aR_it6FeqpMD1aRh1BH0_D6UkjfAQ6zD
- **Repository**: https://github.com/GizzZmo/Marvel-Universe-Idea-Creator-Tool
- **Issues**: https://github.com/GizzZmo/Marvel-Universe-Idea-Creator-Tool/issues
- **Discussions**: https://github.com/GizzZmo/Marvel-Universe-Idea-Creator-Tool/discussions

---

## 📞 Support

If you have any questions or need help:

1. Check the [documentation](#table-of-contents)
2. Search [existing issues](https://github.com/GizzZmo/Marvel-Universe-Idea-Creator-Tool/issues)
3. Create a [new issue](https://github.com/GizzZmo/Marvel-Universe-Idea-Creator-Tool/issues/new)

---

<div align="center">
Made with ❤️ by the Marvel fan community

**[⬆ back to top](#maverick)**
</div>

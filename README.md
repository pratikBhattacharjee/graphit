<div align="center">

# GraphIt

**Transform natural language into stunning charts with AI**

A modern web application that converts conversational prompts into presentation-ready data visualizations using OpenAI's GPT models and Chart.js.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**Personal Project by [Pratik Bhattacharjee](https://github.com/pratikbhattacharjee)**

</div>

---

## Overview

GraphIt bridges the gap between data ideas and visual representations. Simply describe the chart you want in plain English, and GraphIt leverages AI to generate professional, interactive charts ready for presentations, reports, or dashboards.

### Key Capabilities

- **Natural Language Processing**: Describe your desired chart conversationally
- **Multi-Chart Support**: Bar, line, pie, doughnut, radar, and polar area charts
- **Intelligent Parsing**: AI-powered data extraction and chart configuration
- **Real-Time Preview**: Instant visualization of generated charts
- **Error Resilience**: Automatic retry logic with exponential backoff
- **Type-Safe**: Full TypeScript implementation with Zod schema validation

---

## Tech Stack

This project showcases modern web development practices and technologies:

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | Next.js 14 (App Router) | Server-side rendering, API routes, and modern React features |
| **Language** | TypeScript | Type safety and enhanced developer experience |
| **Styling** | Tailwind CSS | Utility-first CSS for rapid UI development |
| **Charts** | Chart.js + react-chartjs-2 | Interactive, responsive chart rendering |
| **AI Integration** | OpenAI API (GPT-4) | Natural language understanding and JSON generation |
| **Validation** | Zod | Runtime type checking and schema validation |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/pratikbhattacharjee/graphit.git
   cd graphit
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Add your OpenAI API key to `.env.local`:
   ```env
   OPENAI_API_KEY=your_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

---

## Project Architecture

```
graphit/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API endpoints
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── chart/            # Chart-related components
│   │   └── ui/               # Reusable UI components
│   ├── lib/                   # Core business logic
│   │   ├── openai.ts         # OpenAI integration
│   │   └── chartAdapter.ts   # Chart.js configuration
│   ├── schemas/               # Zod validation schemas
│   │   └── chartSchema.ts    # Chart data validation
│   └── types/                 # TypeScript definitions
│       └── chart.ts          # Chart type definitions
├── public/                    # Static assets
└── package.json              # Project dependencies
```

---

## Features in Detail

### Natural Language to Chart Conversion
Describe your desired visualization in plain English:
- "Create a bar chart showing Q1 sales: Product A had 150 units, Product B had 230 units"
- "Make a line chart of temperature over the week: Monday 20°C, Tuesday 22°C..."
- "Show a pie chart of market share: Company A 35%, Company B 28%, Company C 37%"

### Chart Types Supported
- **Bar Chart**: Compare discrete categories
- **Line Chart**: Show trends over time
- **Pie Chart**: Display proportions of a whole
- **Doughnut Chart**: Pie chart with a hollow center
- **Radar Chart**: Multi-variable comparison
- **Polar Area Chart**: Circular chart with varying segment sizes

### Robust Error Handling
- Automatic retry mechanism for API failures
- Exponential backoff strategy
- Comprehensive error messages
- Graceful degradation

---

## Development Highlights

This project demonstrates:

- **Clean Architecture**: Separation of concerns with clear boundaries between UI, business logic, and data layers
- **Type Safety**: End-to-end TypeScript with strict mode enabled
- **API Integration**: Structured prompts and response parsing with OpenAI
- **Schema Validation**: Runtime type checking prevents malformed data
- **Modern React Patterns**: Server components, client components, and hooks
- **Responsive Design**: Mobile-first approach with Tailwind CSS

---

## Roadmap

### Current Version (MVP)
- ✅ Natural language prompt processing
- ✅ Multi-chart type support
- ✅ Real-time chart preview
- ✅ Error handling and retry logic
- ✅ Responsive UI design

### Future Enhancements
- 🔜 User authentication and profiles
- 🔜 Save and manage chart history
- 🔜 Export charts (PNG, SVG, PDF)
- 🔜 Advanced customization options
- 🔜 Dataset upload and management
- 🔜 Collaboration and sharing features
- 🔜 Premium features and payment integration

---

## Contributing

This is a personal project, but suggestions and feedback are welcome! Feel free to:

- Open an issue for bug reports or feature requests
- Submit a pull request for improvements
- Share your experience using GraphIt

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## About the Developer

**Pratik Bhattacharjee**

This project was built as a personal exploration of AI-powered web applications, combining modern frontend technologies with natural language processing to create an intuitive data visualization tool.

Connect with me:
- GitHub: [@pratikbhattacharjee](https://github.com/pratikbhattacharjee)
- LinkedIn: [Pratik Bhattacharjee](https://linkedin.com/in/pratikbhattacharjee)
- Portfolio: [pratikbhattacharjee.com](https://pratikbhattacharjee.com)

---

<div align="center">

**Built with ❤️ by Pratik Bhattacharjee**

If you found this project interesting, please consider giving it a ⭐️

</div>


# Life Map | Unified Task Manager

Life Map is a professional productivity tool built with Next.js 15, React, and Genkit AI. It helps users map out their daily objectives with the help of AI-powered task breakdowns and clarity rationale.

## ✨ Features

- **AI Task Breakdown**: Transform complex objectives into actionable sub-tasks using Google Gemini.
- **AI Clarity Rationale**: Understand the strategy behind every suggested breakdown.
- **Multilingual Support**: Professional localized interface for English, Spanish, French, and Japanese.
- **Dark Mode**: Optimized themes for focus and productivity.
- **Persistence**: Your roadmap is saved locally in your browser.
- **Modern UI**: Built with ShadCN UI, Tailwind CSS, and Lucide React icons.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A Google Gemini API Key

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd life-map
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment:
   Create a `.env` file in the root directory:
   ```env
   GOOGLE_GENAI_API_KEY=your_api_key_here
   ```

4. Launch:
   ```bash
   npm run dev
   ```

Open [http://localhost:9002](http://localhost:9002) to start mapping your life.

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **AI Engine**: Genkit with Google AI (Gemini 2.5 Flash)
- **Styling**: Tailwind CSS & ShadCN UI
- **Icons**: Lucide React
- **Language**: TypeScript

# Life Map | Unified Task Manager

Life Map is a professional productivity tool built with Next.js, React, and Genkit AI. It helps users map out their daily objectives with the help of AI-powered task breakdowns.

## Features

- **AI Task Breakdown**: Get suggested actionable sub-tasks for any complex objective.
- **Multilingual Support**: Available in English, Spanish, French, and Japanese.
- **Dark Mode**: Professional dark and light themes.
- **Persistence**: Tasks and settings are saved locally in your browser.
- **Modern UI**: Built with ShadCN UI and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js 18+ 
- An API Key for Google Gemini (for AI features)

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

3. Set up environment variables:
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GOOGLE_GENAI_API_KEY=your_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **AI**: Genkit with Google AI (Gemini 2.5 Flash)
- **Styling**: Tailwind CSS
- **Components**: ShadCN UI
- **Icons**: Lucide React

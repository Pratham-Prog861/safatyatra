# SafatYatra 🎨 🚗

SafatYatra is a premium, student-focused carpool coordination platform designed to make travel from campus to Vadodara Railway Station safe, affordable, and festive. Built specifically for university students during peak holiday seasons like Holi.

## ✨ Features

- **Premium Modular Architecture**: Built with highly reusable, atomic React components.
- **AI-Powered Holi Memories**: (Experimental) Enhance your festival photos with our integrated Gemini AI service.
- **Smart Booking Flow**: checkout-style interface with real-time slot tracking and student ID verification.
- **Vibrant UI/UX**: Designed using a modern design system with Syne & Outfit typography and hardware-accelerated animations.
- **Optimized for Performance**: Utilizes `content-visibility` and GPU-accelerated layers for a buttery-smooth 60fps experience.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS 4.0, Framer Motion
- **Icons**: Lucide React
- **AI Integration**: Google Gemini API

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

1. **Clone and Install**:

   ```bash
   npm install
   ```

2. **Environment Setup**:
   Create a `.env.local` file in the root directory and add your Gemini API Key:

   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Run Dev Server**:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `src/components/layout`: Global navigation and footer.
- `src/components/sections`: Landing page sections (Hero, BookingWidget, etc.).
- `src/services`: External API integrations (Gemini).
- `src/index.css`: Modern design system tokens and performance utilities.

---

Built with ❤️ for the student community.

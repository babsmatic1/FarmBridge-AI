<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>
 
# FarmBridge AI: Bridging the Gap from Farm to Table

**FarmBridge** is an AI-powered platform designed to tackle post-harvest losses in Nigeria by directly connecting smallholder farmers with urban consumers and industrial buyers. Our solution digitizes the agricultural supply chain, providing farmers with the tools they need to increase yield, reduce waste, and achieve fair market prices.

## The Problem

Nigeria, despite its agricultural abundance, faces post-harvest losses of up to 60%. This is primarily due to fragmented supply chains, inadequate storage facilities, and a lack of direct market access for rural farmers, who are often forced to rely on middlemen, diminishing their profits.

## Our Solution

FarmBridge addresses these challenges with a comprehensive digital ecosystem that includes:

### ✨ Key Features

- **Direct Marketplace**: A multi-lingual platform (English, Pidgin, Hausa, Yoruba, Igbo) that connects farmers directly with verified buyers, featuring secure escrow payments.
- **Live Market Pricing**: Real-time commodity price tracking across different regions to ensure fair value for crops.
- **Cold-Chain Logistics**: An integrated network to book refrigerated trucks, find cold storage, and track deliveries, drastically reducing spoilage.
- **AI Crop Advisory**: Satellite-powered insights on soil health, planting calendars, pest alerts, and yield forecasting.
- **FarmBridge AI Chat**: An intelligent assistant providing instant advice on market trends, crop seasons, and troubleshooting.
- **Accessible Technology**: Full-featured web application complemented by USSD support (`*347#`) for accessibility on feature phones.

## 🤖 Technology Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS
- **Backend & Database**: Firebase (Firestore, Authentication)
- **AI & Machine Learning**: Google Gemini API for the AI Chat Assistant
- **Internationalization**: `i18next` for multi-language support

## 🚀 Getting Started

This contains everything you need to run your app locally.

### Prerequisites

- Node.js installed on your machine.

### Installation steps

1.  **Clone the repository:**
    ```bash
    git clonehttps://github.com/babsmatic1/FarmBridge-AI.git
    ```
2.  **Navigate into the project:**
    ```bash
    cd FarmBridge-AI
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add your Gemini API key. This is used for the FarmBridge AI chat feature.
    ```
    GEMINI_API_KEY=YOUR_API_KEY_HERE
    ```
5.  **Run the development server:**
    `bash
npm run dev
`
    The application will be available at `http://localhost:3000` (or another port if 3000 is in use).

## 📂 File Structure

The project is structured as a standard Vite + React application.

```
/
├── public/         # Static assets
├── src/
│   ├── assets/     # Images, fonts, etc.
│   ├── components/ # Reusable React components (e.g., FarmBridgeAI, Messages)
│   ├── lib/        # Utilities and library initializations (e.g., firebase.ts)
│   ├── pages/      # Top-level page components (e.g., Home, Logistics)
│   ├── App.tsx     # Main application component with routing
│   ├── main.tsx    # Entry point of the application
│   └── i18n.ts     # Internationalization configuration
├── .env.local      # Environment variables (ignored by git)
├── README.md       # This file
└── package.json    # Project dependencies and scripts
```

### Team Members

1. **Ifeanyi Afulukwe**
2. **Abdullahi Babatunde**
3. **Favour Ohenhen**

# 🛒 Grocery eCommerce Platform

A full-stack, feature-rich Grocery eCommerce application built with a modern web stack. This platform features a dual-portal interface for **Buyers** (to browse products, manage addresses, order items, chat with an AI assistant, and subscribe to recurring grocery deliveries) and **Sellers** (to manage product listings, monitor sales, and process orders).

---

## 🌟 Key Features

### 👤 Buyer Experience
- **Product Catalog & Advanced Filters**: Browse groceries with robust category routing, search, and pricing configurations.
- **AI-Powered Chat Assistant**: Ask questions and get recipe recommendations or cart suggestions via an integrated **GPT-4o-mini** chatbot.
- **Smart Scheduled Carts (Subscriptions)**: Automate your grocery shopping by scheduling recurring deliveries (weekly, fortnightly, monthly, or custom intervals) powered by a background `node-cron` processor.
- **Saved Addresses Management**: Save and select multiple delivery addresses for quick checkout.
- **Order Tracking**: Review detailed order history, status updates, and itemized receipts.

### 💼 Seller Portal
- **Dashboard Analytics**: Get an overview of inventory metrics, order fulfillments, and revenue statistics.
- **Product Management**: Create, read, update, and toggle active states of grocery products.
- **Order Fulfillment**: Track and manage incoming buyer orders to update their processing status.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 & Vite
- **Styling**: TailwindCSS, CSS Modules
- **State & Routing**: React Router DOM (v7)
- **Icons & Alerts**: Lucide React, React Icons, React Hot Toast
- **API Client**: Axios

### Backend
- **Runtime**: Node.js & Express
- **Database**: MongoDB & Mongoose ORM
- **Authentication**: JWT & HttpOnly Cookie storage, BcryptJS password hashing
- **Automation**: Node-Cron (running scheduled cart processing)
- **AI Integrations**: OpenAI SDK (`gpt-4o-mini`)

---

## 📁 Project Directory Structure

```text
grocery-ecommerce/
├── backend/
│   ├── src/
│   │   ├── config/              # DB connections and configurations
│   │   ├── controllers/         # Request handling logic
│   │   ├── cron/                # Scheduled background cron jobs (recurring orders)
│   │   ├── middleware/          # Auth guards and route validations
│   │   ├── models/              # Mongoose database schemas
│   │   ├── routes/              # Express API route declarations
│   │   ├── services/            # Additional business logic layer
│   │   ├── utils/               # Common helper functions
│   │   ├── app.js               # Express application initialization
│   │   └── server.js            # Server startup and db connection
│   ├── .env                     # Backend environment variables
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable UI components (Navbar, protected routes)
│   │   ├── context/             # Auth/User global state providers
│   │   ├── pages/               # Page views (Landing, Login, Products, Cart, Scheduled, etc.)
│   │   ├── main.jsx             # React application entrypoint
│   │   └── index.css            # Custom and utility CSS configurations
│   ├── package.json
│   └── README.md
│
└── README.md                    # Root project documentation (This file)
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas or a locally running MongoDB instance

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   OPENAI_API_KEY=your_openai_api_key
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will run on `http://localhost:5000`.*

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The client application will run on `http://localhost:5173`.*

---

## ⏳ Background Job Processing (Scheduled Carts)
The system leverages a cron scheduler (`node-cron`) running on the backend that executes every minute (configurable in production) to search for scheduled cart items whose `nextRunAt` timestamps have elapsed. It creates a new buyer order, handles idempotency, and calculates the next run date based on the chosen subscription frequency.

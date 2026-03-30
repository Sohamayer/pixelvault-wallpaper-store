# PixelVault ✦ Unlock Premium Wallpapers

## 📸 Screenshots

<p align="center">
  <img src="./screenshots/Home.png" width="48%" />
  <img src="./screenshots/products.png" width="48%" />
</p>

<p align="center">
  <img src="./screenshots/checkout.png" width="48%" />
  <img src="./screenshots/faculty.png" width="48%" />
</p>

PixelVault is a modern, full-stack web application designed for selling premium, high-definition wallpaper packs. It features a sleek, dark-themed user interface, a seamless shopping experience, and a robust payment gateway integration using **Stripe**.

---

## 🚀 Features

### 💎 Premium Wallpaper Packs
- **Curated Collections:** Browse through various categories like Space & Galaxy, Nature & Landscapes, Abstract & Minimal, and Neon Nights.
- **High Quality:** All wallpapers are provided in 4K resolution, optimized for desktop, tablet, and mobile screens.
- **One-Time Payment:** No subscriptions. Buy once, own forever with lifetime access.

### 💳 Secure Payment Integration
- **Stripe Checkout:** Integrated with Stripe's hosted checkout for a secure and trusted payment experience.
- **Global Support:** Supports multiple payment methods, including credit/debit cards.
- **Automated Verification:** Instant payment verification upon successful transaction.

### 🎨 Modern UI/UX
- **Responsive Design:** Fully responsive layout that looks great on all devices.
- **Dark Mode Aesthetic:** A premium dark-themed interface with smooth animations and gradients.
- **Interactive Elements:** Engaging hover effects, animated backgrounds, and a clean FAQ section.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Library:** [React](https://reactjs.org/)
- **Styling:** CSS Modules (Vanilla CSS)
- **Icons:** [Lucide React](https://lucide.dev/)

### Backend
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** [Express.js](https://expressjs.com/)
- **Payment Gateway:** [Stripe API](https://stripe.com/docs/api)
- **Utilities:** CORS, Dotenv

---

## 📂 Project Structure

```text
pixelvault/
├── backend/                # Express server
│   ├── routes/             # API routes (Payment, etc.)
│   ├── server.js           # Server entry point
│   └── .env                # Backend environment variables
├── frontend/               # Next.js application
│   ├── src/
│   │   ├── app/            # Next.js App Router (Pages & Logic)
│   │   └── components/     # Reusable UI components
│   └── .env.local          # Frontend environment variables
└── README.md               # Project documentation
```

---

## ⚙️ Getting Started

### 1. Prerequisites
- Node.js installed on your machine.
- A Stripe account for API keys.

### 2. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add your Stripe keys:
   ```env
   PORT=5000
   STRIPE_SECRET_KEY=your_stripe_secret_key
   ```
4. Start the server:
   ```bash
   node server.js
   ```

### 3. Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## 🔌 API Endpoints

### Payment Routes (`/api/payment`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/create-checkout-session` | Creates a Stripe checkout session for a specific wallpaper pack. |
| `GET` | `/verify-payment` | Verifies the status of a payment using the `session_id`. |

---

## 🛰️ Frontend Routes

- `/`: The main landing page showcasing all wallpaper packs and features.
- `/success`: The payment success page where users are redirected after a purchase to verify their transaction.
- `/cancel`: The page users are redirected to if they cancel the checkout process.

---

## 🛡️ Security
PixelVault prioritizes user security:
- **No Card Data Storage:** We never store your credit card information on our servers. All transactions are handled by Stripe.
- **Environment Variables:** Sensitive API keys are managed using `.env` files and are never exposed in the client-side code.

---

## 📄 License
This project is for personal use and portfolio demonstration. Commercial redistribution of the wallpapers or code is not permitted.

---
## 👨‍💻 Credits 
Developed by **Soham Aeer**
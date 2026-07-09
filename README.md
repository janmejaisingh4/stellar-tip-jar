# ⭐ Stellar Tip Jar

A modern **Tip Jar dApp** built on the **Stellar Testnet** that enables users to connect their **Freighter Wallet**, view their **XLM balance**, and send **XLM donations** securely.

Developed for the **Rise In – Stellar Journey to Mastery | White Belt Challenge**.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Static%20Typing-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-Styling-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📖 Overview

The Stellar Tip Jar demonstrates the fundamentals of building a decentralized application (dApp) on the Stellar network. It integrates the Freighter Wallet for authentication, fetches the connected wallet's XLM balance, and allows users to send XLM donations on the Stellar Testnet with real-time transaction feedback.

---

## ✨ Features

- 🪪 Connect Freighter Wallet
- 🔒 Disconnect Wallet
- 💰 Display XLM Balance
- 💎 Send XLM on Stellar Testnet
- ✅ Transaction Success & Failure Notifications
- 🔗 Display Transaction Hash
- 📱 Fully Responsive Interface
- 🎨 Modern UI built with Next.js and Tailwind CSS

---

## 🛠 Tech Stack

| Technology | Description |
|---|---|
| Next.js 15 | React Framework |
| React 19 | UI Library |
| TypeScript | Static Typing |
| Tailwind CSS | Styling |
| Freighter Wallet | Stellar Wallet Integration |
| Stellar SDK | Blockchain Transactions |
| Horizon Testnet API | Blockchain Communication |

---

## 📁 Project Structure

```
stellar-tip-jar/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── loading.tsx
│   ├── error.tsx
│   └── not-found.tsx
│
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Footer.tsx
│   ├── WalletConnect.tsx
│   ├── BalanceCard.tsx
│   ├── QRCodeCard.tsx
│   ├── TipForm.tsx
│   └── TransactionStatus.tsx
│
├── lib/
│   ├── constants.ts
│   ├── stellar.ts
│   ├── freighter.ts
│   ├── balance.ts
│   ├── transaction.ts
│   └── utils.ts
│
├── public/
│
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Before running the project, install:

- Node.js 20+
- npm or pnpm
- Git
- [Freighter Wallet Extension](https://www.freighter.app/)

### Clone Repository

```bash
git clone https://github.com/<your-username>/stellar-tip-jar.git
cd stellar-tip-jar
```

### Install Dependencies

Using npm:

```bash
npm install
```

Using pnpm:

```bash
pnpm install
```

### Run Development Server

```bash
npm run dev
```

Open your browser at [http://localhost:3000](http://localhost:3000)

---

## 🔑 Freighter Wallet Setup

1. Install the Freighter Wallet browser extension.
2. Create or import a wallet.
3. Switch the network to **Testnet**.
4. Fund the wallet using [Stellar Friendbot](https://friendbot.stellar.org/).
5. Open the application.
6. Click **Connect Wallet**.
7. Approve the connection request.

---

## 🔄 Transaction Flow

```
User
 │
 ▼
Connect Freighter Wallet
 │
 ▼
Fetch Public Address
 │
 ▼
Fetch XLM Balance
 │
 ▼
Enter Donation Amount
 │
 ▼
Build Stellar Transaction
 │
 ▼
Freighter Signs Transaction
 │
 ▼
Submit to Stellar Testnet
 │
 ▼
Show Transaction Status
```

---

## 📸 Screenshots

> Add screenshots before submission.

```
screenshots/
│
├── home.png
├── wallet-connected.png
├── balance.png
└── transaction-success.png
```

---

## ✅ Testing Checklist

- [ ] Wallet connects successfully
- [ ] Wallet disconnects successfully
- [ ] Wallet balance loads correctly
- [ ] Valid XLM transaction succeeds
- [ ] Invalid amount displays an error
- [ ] User rejection is handled
- [ ] Transaction hash is displayed
- [ ] Responsive layout works on mobile

---

## 📦 Build for Production

```bash
npm run build
```

Run production server:

```bash
npm start
```

---

## 🌟 Future Improvements

- Transaction History
- QR Code Scanner
- Wallet Auto Reconnect
- Multi-token Support
- Soroban Smart Contract Integration
- Dark / Light Theme
- Explorer Link for Transaction Hash
- Donation Analytics Dashboard

---

## 👤 Author

**Janmejai Singh**

Built with ❤️ using Next.js, Freighter Wallet, and the Stellar Testnet for the Rise In – Stellar Journey to Mastery White Belt Challenge.
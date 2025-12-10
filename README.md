# 🚀 Crypto Portfolio Tracker

> A comprehensive Web3-enabled cryptocurrency portfolio management application built with React, TypeScript, and modern blockchain integration.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.1-61dafb.svg)](https://reactjs.org/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.8-764abc.svg)](https://redux-toolkit.js.org/)
[![wagmi](https://img.shields.io/badge/wagmi-2.16-000000.svg)](https://wagmi.sh/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Key Architectural Decisions](#-key-architectural-decisions)
- [API Integrations](#-api-integrations)
- [Development Roadmap](#-development-roadmap)
- [Screenshots](#-screenshots)
- [License](#-license)

## 🎯 Overview

A production-ready cryptocurrency portfolio management system that aggregates holdings from multiple sources (Web3 wallets, centralized exchanges) into a unified dashboard. Built with enterprise-grade architecture focusing on type safety, real-time data synchronization, and seamless user experience.

### What Makes This Project Stand Out

- **Multi-Source Portfolio Aggregation**: Combines data from Web3 wallets (MetaMask, WalletConnect) and exchange APIs (Binance, Coinbase)
- **Automatic Token Discovery**: No manual entry needed - automatically detects all ERC-20 tokens and balances
- **Real-Time Synchronization**: Live price updates and balance tracking across all sources
- **Type-Safe Architecture**: Full TypeScript implementation with comprehensive type definitions
- **Production-Ready State Management**: Redux Toolkit with async thunks and proper error handling
- **Secure Authentication**: Firebase Auth integration with protected routes

## ✨ Key Features

### 📊 Portfolio Management
- **Unified Dashboard**: Single view of all crypto holdings across wallets and exchanges
- **Real-Time Valuation**: Live portfolio value calculation with profit/loss tracking
- **Multi-Asset Support**: Ethereum, ERC-20 tokens, and exchange holdings
- **Historical Performance**: Portfolio value tracking over time with interactive charts

### 🔐 Web3 Integration
- **Wallet Connection**: MetaMask, Coinbase Wallet, WalletConnect support via wagmi
- **Auto-Discovery**: Automatic detection of all tokens in connected wallets
- **Multi-Chain Support**: Ethereum, Polygon, Arbitrum (extensible architecture)
- **Real-Time Balance Updates**: 30-second refresh intervals for live data

### 🏦 Exchange Integration
- **API Integration**: Binance and Coinbase Pro read-only API support
- **Secure Credentials**: Encrypted storage of API keys with Firebase
- **Balance Synchronization**: Automatic syncing of exchange holdings
- **Trading History**: Average cost calculation from historical trades

### 📈 Analytics & Visualization
- **Interactive Charts**: Recharts-powered visualizations for portfolio and asset performance
- **Profit/Loss Tracking**: Real-time P&L calculations with percentage breakdowns
- **Market Data**: Live cryptocurrency prices from CoinGecko API
- **Asset Details**: Individual asset performance and holdings breakdown

## 🛠 Tech Stack

### Frontend
- **React 19.1** - Latest React with concurrent features
- **TypeScript 5.8** - Full type safety across the application
- **Redux Toolkit 2.8** - Centralized state management with RTK Query
- **React Router DOM 7.7** - Client-side routing with protected routes
- **Recharts 3.1** - Data visualization and charting

### Web3 & Blockchain
- **wagmi 2.16** - React hooks for Ethereum
- **viem 2.33** - TypeScript-first Ethereum interaction library
- **Alchemy/Moralis APIs** - Token discovery and blockchain data

### Backend & Services
- **Firebase 12.0** - Authentication and secure storage
- **CoinGecko API** - Real-time cryptocurrency market data
- **Binance API** - Exchange portfolio integration
- **Coinbase API** - Exchange portfolio integration

### Development Tools
- **Vite 7.0** - Lightning-fast build tool and dev server
- **ESLint** - Code quality and consistency
- **TypeScript ESLint** - TypeScript-specific linting rules

## 🚀 Key Architectural Decisions

### 1. **Type-First Development**
Every data structure is defined in TypeScript interfaces before implementation, ensuring compile-time safety and better IDE support.

```typescript
// types/portfolioTypes.ts
export interface Asset {
    id: string;
    symbol: string;
    name: string;
    balance: number;
    currentPrice: number;
    totalValue: number;
    profitLoss: number;
    source: "wallet" | "exchange";
}
```

### 2. **Async Thunks for Data Fetching**
All API calls use Redux Toolkit's `createAsyncThunk` for consistent error handling and loading states.

```typescript
// state/portfolioSlice.ts
export const fetchPortfolioData = createAsyncThunk<
    Portfolio,
    void,
    {rejectValue: string}
>(
    'portfolio/fetchPortfolioData',
    async (_, {rejectWithValue}) => {
        // API logic here
    }
);
```

### 3. **Protected Route Pattern**
Custom route guards ensure proper authentication flow and prevent unauthorized access.

```typescript
// components/nav/protectedRoute.tsx
export const ProtectedRoute: React.FC<routeChildren> = ({
    children,
    redirectTo = "/login"
}) => {
    const {isAuthenticated, isLoading} = useAppSelector(state => state.auth);
    
    if (isLoading) return <LoadingSpinner />;
    if (!isAuthenticated) return <Navigate to={redirectTo} />;
    
    return <>{children}</>;
};
```

### 4. **Agentic Integration**
AI generated insights based on key economic & on-chain indicators.

<img width="1431" height="720" alt="Screenshot 2025-12-04 at 08 31 29" src="https://github.com/user-attachments/assets/ae8b4855-7404-48c2-8496-5b1caa940a4c" />


## 🔌 API Integrations

### 1. Web3 Integration (wagmi + viem)

**Wallet Connection**
```typescript
import { useConnect, useAccount } from 'wagmi';

const { connect, connectors } = useConnect();
const { address, isConnected } = useAccount();
```

**Token Discovery**
- Uses Alchemy API to get all ERC-20 tokens
- Automatically fetches balances for each token
- No manual token entry required

### 2. CoinGecko API

**Real-Time Price Data**
```typescript
interface CoinGeckoResponse {
    id: string;
    symbol: string;
    currentPrice: number;
    marketCap: number;
    price_change_percentage_24h: number;
}
```

**Rate Limiting**: 50 calls/minute on free tier (implemented with request queuing)

### 3. Exchange APIs (Binance/Coinbase)

**Features**:
- Read-only API access (no trading permissions)
- Automatic balance synchronization
- Trading history for cost basis calculation
- Secure credential storage with Firebase

**Security**:
- API keys encrypted at rest
- No secret keys stored in frontend
- Server-side validation of credentials

## 🗺 Development Roadmap

### ✅ Phase 1: Foundation - COMPLETED
- [x] Project setup with TypeScript + React + Vite
- [x] Firebase authentication integration
- [x] Redux Toolkit store configuration
- [x] Type definitions for all data structures
- [x] Protected routing implementation
- [x] Basic UI layout with sidebar navigation

### ✅ Phase 2: Authentication - COMPLETED
- [x] Email/password authentication
- [x] Sign up flow with validation
- [x] Login flow with error handling
- [x] Auth state listener for session persistence
- [x] Logout functionality
- [x] Protected route guards

### 🚧 Phase 5: Portfolio Dashboard MVP - IN PROGRESS
- [x] Portfolio overview component
- [x] Wealth chart with Recharts (24h, 7d, 30d, 1y)
- [x] Real-time portfolio valuation
- [x] Profit/loss calculations
- [ ] Multi-source data aggregation
- [ ] Asset list with sorting/filtering

### 📅 Phase 3: Web3 Integration 
- [ ] wagmi configuration and setup
- [ ] Wallet connection UI (MetaMask, WalletConnect)
- [ ] Token auto-discovery service
- [ ] Real-time balance updates
- [ ] Multi-chain support (Ethereum, Polygon, Arbitrum)
- [ ] Wallet disconnection handling

### 📅 Phase 4: Exchange Integration
- [ ] Binance API integration
- [ ] Coinbase Pro API integration
- [ ] Secure API credential management
- [ ] Balance synchronization
- [ ] Trading history fetching
- [ ] Average cost calculation

### 📅 Phase 6: Asset Details
- [ ] Individual asset detail pages
- [ ] Asset metrics display
- [ ] Holdings breakdown by source
- [ ] Transaction history (if available)

### 📅 Phase 7: Polish & Production
- [ ] Error boundary implementation
- [ ] Loading states and skeletons
- [ ] Responsive design optimization
- [ ] Performance optimization
- [ ] Production deployment (Vercel)
- [ ] Environment variable security
- [ ] Documentation completion

### 🔮 Future Enhancements (Post-MVP)
- [ ] AI Conversational Interface
- [ ] AI Wealth Management Workflow


## 📸 Screenshots

<img width="2531" height="1292" alt="Screenshot 2025-12-10 at 13 07 33" src="https://github.com/user-attachments/assets/e7832c2f-5b4e-4b49-912e-2fee0678ec46" />


**Planned Views**:
1. Dashboard - Portfolio overview with total value and asset breakdown
2. Asset Detail - Individual cryptocurrency analysis and charts
3. Wallet Connection - Web3 wallet integration interface
4. Settings - Exchange API configuration and preferences

## 🧪 Testing Strategy

### Current Testing Setup
- ESLint for code quality
- TypeScript for compile-time error detection
- Manual testing during development

### Planned Testing Infrastructure
- Jest + React Testing Library for unit tests
- Mock Web3 provider for wallet testing
- API mocking for consistent test data

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@RicardOnChain](https://github.com/RicardOnChain)
- LinkedIn: [Ricardo David](https://www.linkedin.com/in/ricardosousadavid/)
- Portfolio: [http://ricardodavid-fs-web3.netlify.app/](http://ricardodavid-fs-web3.netlify.app/)

## 🙏 Acknowledgments

- [wagmi](https://wagmi.sh/) - React Hooks for Ethereum
- [CoinGecko](https://www.coingecko.com/) - Cryptocurrency market data
- [Firebase](https://firebase.google.com/) - Authentication and backend services
- [Recharts](https://recharts.org/) - Charting library
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management

---

⭐ If you find this project interesting or useful, please consider giving it a star!

## 📊 Project Stats

![TypeScript](https://img.shields.io/badge/TypeScript-95%25-blue)
![Code Size](https://img.shields.io/github/languages/code-size/yourusername/crypto-portfolio-app)
![Last Commit](https://img.shields.io/github/last-commit/yourusername/crypto-portfolio-app)
![Issues](https://img.shields.io/github/issues/yourusername/crypto-portfolio-app)

---

**Note**: This project is under active development. Features marked as "coming soon" are in the roadmap and will be implemented according to the development schedule.

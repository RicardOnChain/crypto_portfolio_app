import { Exchange, Wallet } from "./services"

//Portfolio
export interface Asset {
    id: string,
    symbol: string,
    name: string,
    amount: number,
    averageCost?: number,
    currentPrice: number,
    profitLoss: number,
    source: "wallet" | "exchange"
}

export interface Portfolio {
    name: string,
    assets: Asset[],
    totalValue: number,
    totalProfitLoss: number,
    lastUpdated:Date,
}

export interface PortfolioState {
    data: Portfolio | null,
    loading: boolean,
    error: string | null,
    walletConnected: Wallet | null,
    exchangesConnected: Exchange[] | null,
}



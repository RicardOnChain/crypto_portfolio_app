import { Url } from "url"
import { Exchange, Wallet } from "./servicesTypes"

//Portfolio
export interface Asset {
    id: string,
    symbol: string,
    logo: Url | null,
    name: string,
    balance: number,
    averageCost?: number,
    currentPrice: number,
    totalValue: number,
    profitLoss: number,
    lastUpdated: Date,
    priceChange24h?: number,
    source: "wallet"| "exchange"
}

export interface PortfolioSnapshot {
    timestamp: Date,
    totalValue:number,
    totalProfitLoss: number,
}

export interface Portfolio {
    name: string,
    assets: Asset[],
    totalValue: number,
    totalProfitLoss: number,
    history: PortfolioSnapshot[]
}

export interface PortfolioState {
    data: Portfolio | null,
    loading: boolean,
    lastUpdated:Date | null,
    error: string | null,
    walletsConnected: Wallet[],
    exchangesConnected: Exchange[],
}



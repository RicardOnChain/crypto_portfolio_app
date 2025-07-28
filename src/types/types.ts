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

//Exchanges & Browser Wallets

export interface ExchangeAPICredentials {
    apiKey: string,
    apiSecret: string,
    sandbox?: boolean
}

export interface Exchange {
    id: string,
    name: 'binance' | 'coinbase',
    isConnected: boolean,
    credentials: ExchangeAPICredentials,
    lastSync: Date | null
    lastSyncStatus: 'sucess' | 'error' | 'pending' | null,
    lastError: ApiError | null
}

export interface Wallet {
    name: string,
    address: string,
    lastSync: Date | null
}

//Coingecko APIs
export interface CoinGeckoResponse {
    id:string,
    symbol:string,
    currentPrice: number,
    marketCap: number,
    fdValuation: number
    price_change_percentage_1h?: number,
    price_change_percentage_24h?: number,
    price_change_percentage_7d?: number,
    price_change_percentage_14d?: number,
    price_change_percentage_30d?: number,
    price_change_percentage_200d?: number,
    price_change_percentage_1y?: number,
    lastSync: Date | null
}

// Helper type for chart timeframe options
export type PriceChangeTimeframe = '1h' | '24h' | '7d' | '14d' | '30d' | '200d' | '1y'

export interface ChartTimeframeOption {
  label: string,
  value: PriceChangeTimeframe,
  key: keyof Pick<CoinGeckoResponse, 
    'price_change_percentage_1h' | 
    'price_change_percentage_24h' | 
    'price_change_percentage_7d' |
    'price_change_percentage_14d' |
    'price_change_percentage_30d' |
    'price_change_percentage_200d' |
    'price_change_percentage_1y'
  >
}

export interface ApiError {
  message: string,
  status: number,
}

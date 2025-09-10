export interface ApiError {
  message: string,
  status: number,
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
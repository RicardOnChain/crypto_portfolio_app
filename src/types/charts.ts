import { CoinGeckoResponse } from "./servicesTypes"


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

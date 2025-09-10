import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'
import {Portfolio, PortfolioSnapshot, PortfolioState} from '../types/portfolioTypes'
import { Exchange, Wallet } from '../types/servicesTypes'



//initial state of the Portfolio
const initialState: PortfolioState = {
    data:null,
    loading:false,
    lastUpdated: null,
    error: null,
    walletsConnected: [],
    exchangesConnected: []
}


export const fetchPortfolioData = createAsyncThunk<
    Portfolio,
    void, //must change later to match the existing assets held
    {rejectValue: string}
>(
    'portfolio/fetchPortfolioData',
    async (_, {rejectWithValue}) => {
    try{
        // TODO: Replace with real API calls
        // For now, return mock data to get UI working
        const mockPortfolio: Portfolio = {
            name: "Main Portfolio",
            totalValue: 12485.50,
            totalProfitLoss: 2485.50,
            assets: [
                {
                    id: "bitcoin",
                    symbol: "BTC",
                    logo: null,
                    name: "Bitcoin",
                    balance: 0.5,
                    averageCost: 38000.00,
                    currentPrice: 43250.00,
                    totalValue: 21625.00,
                    profitLoss: 2625.00,
                    lastUpdated: new Date(),
                    priceChange24h: 2.45,
                    source: "wallet"
                },
                {
                    id: "ethereum", 
                    symbol: "ETH",
                    logo: null,
                    name: "Ethereum",
                    balance: 3.2,
                    averageCost: 2200.00,
                    currentPrice: 2580.00,
                    totalValue: 8256.00,
                    profitLoss: 1216.00,
                    lastUpdated: new Date(),
                    priceChange24h: -1.23,
                    source: "exchange"
                }
            ],
            history:[
                { timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), totalValue: 11200, totalProfitLoss: 1200},
                { timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), totalValue: 11850, totalProfitLoss: 1850},
                { timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), totalValue: 12100, totalProfitLoss: 2100},
                { timestamp: new Date(), totalValue: 12485.50, totalProfitLoss: 2485.50}
            ]
        }
        return mockPortfolio

    }
    catch (error: any){
        return rejectWithValue(error.message || 'Failed to fetch portfolio data')
    }
})




export const portfolioSlice = createSlice({
    name:"portfolio",
    initialState,
    reducers: {
        connectWallet: (state, action:PayloadAction<Wallet>) => {
            state.walletsConnected.push(action.payload)
        },

        disconnectWallet: (state, action:PayloadAction<Wallet>) =>{
            const updatedList = state.walletsConnected.filter(wallet => wallet.address != action.payload.address)
            
            state.walletsConnected = updatedList
        },

        connectExchange: (state, action: PayloadAction<Exchange>) => {
            //exchange duplication validation must occurr directly on the frontend
            state.exchangesConnected.push(action.payload)  
        },

        disconnectExchange: (state, action:PayloadAction<string>) =>{
            const updatedList= state.exchangesConnected.filter(ex => ex.name != action.payload)

            state.exchangesConnected = updatedList
        },

        addPortfolioSnapshot: (state, action: PayloadAction<PortfolioSnapshot>) => {
            if (state.data) {
                state.data.history.push(action.payload)
                // Keep only last 30 days of history
                if (state.data.history.length > 30) {
                    state.data.history = state.data.history.slice(-30)
                }
            }
        },
        
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchPortfolioData.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchPortfolioData.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
                state.lastUpdated = new Date()
                state.error = null
            })
            .addCase(fetchPortfolioData.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload || 'Failed to fetch portfolio data'
            })
    }
})


export const {
    connectWallet,
    disconnectWallet,
    connectExchange,
    disconnectExchange,
    addPortfolioSnapshot,
} = portfolioSlice.actions

export default portfolioSlice.reducer
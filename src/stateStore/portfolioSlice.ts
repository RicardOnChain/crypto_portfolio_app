import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'
import { Exchange, PortfolioState, Wallet} from '../types/types'


//initial state of the Portfolio
const initialState: PortfolioState = {
    data:null,
    loading:false,
    error: null,
    walletConnected: null,
    exchangesConnected: []
}

const PortfolioSlice = createSlice({
    name:"portfolio",
    initialState,
    reducers: {
        connectWallet: (state, action:PayloadAction<Wallet>) => {
            state.walletConnected =  action.payload 
        },
        connectNewExchange: (state, action:PayloadAction<Exchange>) => {
            state.exchangesConnected = [...prevState, action.payload]
        }
    },
    extraReducers: {}
})

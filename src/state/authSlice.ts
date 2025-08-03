import { createSlice } from "@reduxjs/toolkit";
import { AuthState } from "../types/auth";


const initialState:AuthState = {
    user: null,
    isAuthenticated:false,
    isLoading:false,
    isLogingIn:false,
    isSigningUp:false,
    isLogingOut:false,
}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers:{

    },
    extraReducers(builder) {
        
    }
})
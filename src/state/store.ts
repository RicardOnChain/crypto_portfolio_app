import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./authSlice";
export const store = configureStore({
    reducer:{
        auth: authSlice.reducer
    },
    devTools: process.env.NODE_ENV !== 'production'
})

export type RootState = ReturnType<typeof store.getState> // returns the type of the redux state store
export type AppDispatch = typeof store.dispatch // returns the type of the dispatch function for the redux state store

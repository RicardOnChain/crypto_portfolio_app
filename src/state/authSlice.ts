import { createAsyncThunk, createSlice, isRejectedWithValue, PayloadAction } from "@reduxjs/toolkit";
import { AuthError, AuthState, FirebaseUser, LoginCredentials, SignupCredentials, User } from "../types/auth";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../config/firebase";


const initialState:AuthState = {
    user: null,
    isAuthenticated:false,
    isLoading:false,
    isLogingIn:false,
    isSigningUp:false,
    isLogingOut:false,
    error:undefined 
}

export const signUpUser = createAsyncThunk<
    User, //type of answer when suceeds
    SignupCredentials, //type of argument
    { rejectValue: AuthError } // Define reject type
    >(
    'auth/signup',
    async (credentials:SignupCredentials, {rejectWithValue}) => {
        try{
            const data = await createUserWithEmailAndPassword(auth,credentials.email,credentials.password)
            return{ //payload returned in action
                uId: data.user.uid,
                email: data.user.email,
                displayName: data.user.displayName,
                photoURL: data.user.photoURL,
            }
        } catch (error:any){
            return rejectWithValue ({
                code: error.code || 'unknown',
                message: error.message || 'An error occurred during signup'
            })
        }
    }
)

export const loginUser = createAsyncThunk<
    User,
    LoginCredentials,
    {rejectValue: AuthError}
    >(
    'auth/login',
    async (credentials: LoginCredentials, {rejectWithValue}) =>{
        try {
            const data = await signInWithEmailAndPassword(auth, credentials.email, credentials.password)
            return{
                uId: data.user.uid,
                email: data.user.email,
                displayName: data.user.displayName,
                photoURL: data.user.photoURL,
            }
        }catch (error:any){
            return rejectWithValue({
                code: error.code || 'unknown',
                message: error.message || 'An error occurred during login'
            }
            )
        }
    } 
)

export const logoutUser = createAsyncThunk<
    boolean,
    void,
    {rejectValue: AuthError}
    >(
    'auth/logout',
    async (_, {rejectWithValue}) =>{
        try{
            await signOut(auth)
            return true
        }catch (error:any){
            return rejectWithValue({
                code: error.code || 'unknown',
                message: error.message || 'An error occurred during logout'
            })
        }
    }
)

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers:{

    },
    extraReducers(builder) {
        builder
            .addCase(signUpUser.pending, (state)=>{
                state.isLoading = true
                state.isSigningUp = true
            })
            .addCase(signUpUser.fulfilled, (state, action:PayloadAction<User>)=>{
                state.user = action.payload
                state.isAuthenticated = true
                state.isLoading = false
                state.isSigningUp = false
            })
            .addCase(signUpUser.rejected, (state, action: PayloadAction<AuthError | undefined>)=>{
                state.isLoading = false
                state.isSigningUp = false
                state.error = action.payload 
            })
             .addCase(loginUser.pending, (state)=>{
                state.isLoading = true
                state.isLogingIn = true
            })
            .addCase(loginUser.fulfilled, (state, action:PayloadAction<User>)=>{
                state.user = action.payload
                state.isAuthenticated = true
                state.isLoading = false
                state.isLogingIn = false
            })
            .addCase(loginUser.rejected, (state, action: PayloadAction<AuthError | undefined>)=>{
                state.isLoading = false
                state.isSigningUp = false
                state.error = action.payload 
            })        
             .addCase(logoutUser.pending, (state)=>{
                state.isLoading = true
                state.isLogingOut = true
            })
            .addCase(logoutUser.fulfilled, (state)=>{
                state.user = null
                state.isAuthenticated = false
                state.isLoading = false
                state.isLogingOut = false
            })
            .addCase(logoutUser.rejected, (state, action: PayloadAction<AuthError | undefined>)=>{
                state.isLoading = false
                state.isLogingOut = false
                state.error = action.payload 
            })        
    }
})

export default authSlice.reducer
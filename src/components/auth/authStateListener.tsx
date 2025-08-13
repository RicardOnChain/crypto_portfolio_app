import { onAuthStateChanged } from "firebase/auth"
import { useEffect } from "react"
import { auth } from "../../config/firebase"
import { useAppDispatch, useAppSelector } from "../../hooks/redux"
import { setAuthUser } from "../../state/authSlice"
import { AuthState, User } from "../../types/authTypes"

export const AuthStateListener = () =>{
    const dispatch = useAppDispatch()
    const state = useAppSelector (state => state.auth)
    useEffect(() =>{
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser){
                const user:User = {
                    uId : firebaseUser.uid,
                    email : firebaseUser.email,
                    username : firebaseUser.displayName,
                    photoURL : firebaseUser.photoURL
                }

                const payload:AuthState = {
                    user: user,
                    isAuthenticated: true,
                    isLoading: false,
                    isLogingIn:false,
                    isSigningUp: false,
                    isLogingOut: false,
                    error: undefined
                }
                dispatch (setAuthUser(payload))
            } else{
                const payload:AuthState = {
                    user: null,
                    isAuthenticated: false,
                    isLoading: false,
                    isLogingIn:false,
                    isSigningUp: false,
                    isLogingOut: false,
                    error: undefined
                }
                dispatch (setAuthUser(payload))
            }
        })    
        return () => {
            unsubscribe()
        }
    },[])
    
    return null
}

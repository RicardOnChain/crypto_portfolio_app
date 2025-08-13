import { loginUser, signUpUser } from "../../state/authSlice"
import { auth } from "../../config/firebase"
import { LoginCredentials, SignupCredentials } from "../../types/authTypes"
import { useState } from "react"
import { useAppDispatch, useAppSelector } from "../../hooks/redux"
import { AuthError } from "firebase/auth"

export const Signup = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState ('')
    const [username, setUsername] = useState ('')


    const {user, isLoading, error} = useAppSelector(state => state.auth)
    const dispatch = useAppDispatch()

    const handleSubmit = async (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!email || !password){
            return 
        }

        const credentials: SignupCredentials = {
            email: email,
            password: password,
            username: username
        }
        await dispatch(signUpUser(credentials))

    }

    return (
        <div className="loginCard">
            <img src="" alt="" />
            <h2>Welcome to App</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="Username"> Username</label>
                <input 
                    type="string" 
                    name="displayname" 
                    id="username"
                    onChange={e => setUsername(e.target.value)}
                    required
                    />

                <label htmlFor="userEmail"> Email</label>
                <input 
                    type="email" 
                    name="user_email" 
                    id="userEmail"
                    onChange={e => setEmail(e.target.value)}
                    required
                    />
                
                <label htmlFor="userPassword"> Password</label>
                <input 
                    type="password" 
                    name="user_password" 
                    id="userPassword"
                    onChange={e => setPassword(e.target.value)}
                    required
                    />
                
                <label htmlFor="userPassword"> Confirm password</label>
                <input 
                    type="password" 
                    name="user_password" 
                    id="userPassword"
                    onChange={e => setPassword(e.target.value)}
                    required
                    />
                <button 
                    type="submit"
                    >
                {isLoading ? 'Loading...' : 'Sign up'}
                </button>
            </form>
            <p>------- or -------</p>
            <button className="loginMethodCard">
                <img src="" alt="" />
                <p> Continue with Google</p>
            </button>
            <button className="loginMethodCard">
                <img src="" alt="" />
                <p> Continue with Apple</p>
            </button>
        </div>
    )

}
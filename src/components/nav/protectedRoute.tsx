import { Navigate } from "react-router-dom"
import { useAppSelector } from "../../hooks/redux"
import { routeChildren } from "../../types/navTypes"

export const ProtectedRoute:React.FC<routeChildren> = ({
    children,
    redirectTo= "/login"
}) =>{
    const {isAuthenticated, isLoading} = useAppSelector(state => state.auth)

    if (isLoading){
        console.log ("Verifying autentication")
        return null
            //create loading component later
    } 
    if (!isAuthenticated){
        return (
            <Navigate to={redirectTo} replace/>
        )
    }
    return (
      <>{children}</>
    )
}

import { Navigate, redirect } from "react-router-dom";
import { useAppSelector } from "../../hooks/redux";
import { routeChildren } from "../../types/navTypes";


export const AuthRoute: React.FC<routeChildren> = ({
    children,
    redirectTo = "/portfolio"
}) => {
    const {isLoading, isAuthenticated} = useAppSelector (state => state.auth)

    if (isLoading){
        console.log ("Loading login/signin")
        return null
            //create loading component later
    } 
    if (isAuthenticated){
        return (
            <Navigate to={redirectTo} replace/>
        )
    }
    return (
      <>{children}</>
    )
}

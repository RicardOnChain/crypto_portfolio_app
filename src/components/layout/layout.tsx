import { Link } from "react-router-dom";
import { routeChildren } from "../../types/navTypes";

export const Layout:React.FC<routeChildren>= (
    {children}
) => {
    return (
        <>
            <div className="sidebar">
                <Link to="/dashboard" className= "sidebar-item">
                    <img src=""/>
                    <p>Dashboard</p>
                </Link>
                <Link to="settings" className= "sidebar-item">
                    <img src=""/>
                    <p>settings</p>
                </Link>
            </div>
            <>
            {children}
            </>
        </>

    )

}
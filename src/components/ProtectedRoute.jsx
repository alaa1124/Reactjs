import { Navigate, Outlet ,useLocation } from "react-router";
import useAuth from "../hooks/useAuth";


function ProtectedRoute () {
    const { loggedUser } = useAuth();
    const location = useLocation();

    console.log(location);

    if(!loggedUser){
        const destination = location.state?.from || "/profile";
        return <Navigate to={destination} state={{ from: location.pathname }} replace/>
    }

    return <Outlet/>;
}

export default ProtectedRoute;

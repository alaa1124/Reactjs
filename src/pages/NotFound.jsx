import { Link } from "react-router";
function NotFound(){
    return (
        <div className="not-found">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <Link to="/">Go To Home</Link>
        </div>
    )
}

export default NotFound;
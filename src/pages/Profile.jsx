import useAuth from "../hooks/useAuth";
import "./login.css";

function Profile() {
    const { loggedUser } = useAuth();
    return (
        <div className="login-page">
            <div className="login-form">
                <div className="login-heading">
                    <h1>Welcome Back {username}</h1>
                    <p>You Have Been Logged In</p>
                    <button onClick={logOut}>Logout</button>
                </div>
            </div>
        </div>
    );

}

export default Profile;
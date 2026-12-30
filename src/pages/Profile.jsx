import useAuth from "../hooks/useAuth";
import "./login.css";

// import useDocumentTitle from "../hooks/useDocumentTitle";
import PageTitle from "../components/PageTitle";

function Profile() {
    const { loggedUser } = useAuth();
    // useDocumentTitle(`Welcome, ${loggedUser.firstName}`);
    return (
        <>
        <PageTitle title="Profile" description={`Hello ${loggedUser.firstName}`}/>
        <div className="login-page">
            <div className="login-form">
                <div className="login-heading">
                    <h1>Welcome Back {loggedUser.firstName}</h1>
                    <p>You Have Been Logged In</p>
                </div>
            </div>
        </div>
        </>
    );

}

export default Profile;
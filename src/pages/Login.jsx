import { useState, useRef } from "react";
import useAuth from "../hooks/useAuth";
import { Navigate } from "react-router";
import "./login.css";
// , useLocation
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { loggedUser, loginUser } = useAuth();

  // const location = useLocation();

  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    // Delete Old Errors
    setError("");
    if (username.trim() === "") {
      setError("Username Cant Be Empty");
      usernameRef.current.focus();
      return;
    }
    if (password.trim() === "") {
      setError("Password Cant Be Empty");
      passwordRef.current.focus();
      return;
    }
    setIsLoading(true);
    fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed To Login");
        return res.json();
      })
      .then((data) => {
        const user = {
          id: data.id,
          firstName: data.firstName,
        };
        loginUser(user);
        setUsername("");
        setPassword("");
      })
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false));
  }

  // function logOut() {
  //   localStorage.removeItem("userData");
  //   logoutUser(null);
  //   setUsername("");
  //   setPassword("");
  //   setError("");
  // }
  if (loggedUser) {
    return <Navigate to="/profile" replace />;
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            ref={usernameRef}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            ref={passwordRef}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? "Trying To Login ..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;

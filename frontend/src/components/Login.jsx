import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { apiRequest } from "../services/api";

function Login() {

    // Allows navigation between pages after login
    const navigate = useNavigate();
    
    // Store the email entered by the student
    const [email, setEmail] = useState("");
    
     // Store the password entered by the student
    const [password, setPassword] = useState("");

    // Stores success or error messages
    const [message, setMessage] = useState("");

    // Tracks whether the login request is running
    const [isLoading, setIsLoading] = useState(false);

    // Runs when the student submits the login form
async function handleSubmit(event) {

    // Prevent the browser from refreshing the page
    event.preventDefault();

    console.log("Login button clicked!");

    // Clear any previous message
    setMessage("");

    // Show the loading state
    setIsLoading(true);

    try {
        // Send login details to the Spring Boot backend
        const response = await apiRequest("/api/login", {
            method: "POST",
            body: JSON.stringify({
                email: email,
                password: password
            }),
        });
            // Check what the backend sends to React
           console.log("Login response:", response);
           
           // Check whether JWT token exists
           console.log("JWT token:", response.token);
        // Display the backend response
        // Save the JWT token in browser storage
        localStorage.setItem("campuslyToken", response.token);
        
        // Save student details for later use
        localStorage.setItem("campuslyUser", JSON.stringify({
            id: response.id,
            fullName: response.fullName,
            email: response.email,
            role: response.role
        }));
        
        // Redirect to dashboard after successful login
        navigate("/dashboard");

    } catch (error) {

        // Display an error if login fails
        setMessage(error.message);

    } finally {

        // Stop the loading state
        setIsLoading(false);
    }
}
    return (
       <div className="register-page login-screen">

            {/* Left side: Campusly branding */}
            <div className="register-brand">
                <Link to="/" className="register-logo">
                    <span>C.</span> Campusly
                </Link>

                <div className="register-brand-content">
                    <span className="register-eyebrow">
                        GOOD TO HAVE YOU BACK
                    </span>

                    <h1>
                        Your campus.
                        <br />
                        Your <span>people.</span>
                    </h1>

                    <p>
                        Pick up where you left off. Connect with your
                        community and discover what's happening on campus.
                    </p>

                    <div className="register-brand-note">
                        <span>✦</span> Your campus community is waiting.
                    </div>
                </div>
            </div>

            {/* Right side: Login form */}
            <div className="register-form-section">
                <div className="register-form-container">

                    <span className="form-eyebrow">
                        WELCOME BACK
                    </span>

                    <h2>Log in to Campusly</h2>

                    <p className="register-subtitle">
                        Enter your details to access your account.
                    </p>

                    <form className="register-form" onSubmit={handleSubmit}>

                        <label htmlFor="loginEmail">College email</label>
                        <input
                            type="email"
                            id="loginEmail"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />

                        <label htmlFor="loginPassword">Password</label>
                        <input
                            type="password"
                            id="loginPassword"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                                {message && (
                                    <p role="alert" className="register-message">
                                        {message}
                                    </p>
                                )}
                        <button type="submit" disabled={isLoading}>
                            {isLoading ? "Logging in..." : "Log In"}
                            <span>→</span>
                        </button>
                    </form>

                    <p className="register-login-link">
                        New to Campusly?
                        <Link to="/register"> Create an account</Link>
                    </p>

                    <p className="register-terms">
                        Your campus. Your people. Your opportunities.
                    </p>

                </div>
            </div>

        </div>
    );
}

export default Login;
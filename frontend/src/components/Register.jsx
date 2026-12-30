
import { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function Register() {
    // Store the registration form values
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    // Store success and error messages
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Update the matching field whenever the user types
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    // Validate and submit the registration form
    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");

        if (formData.password !== formData.confirmPassword) {
            setMessage("Passwords do not match!");
            return;
        }

        if (formData.password.length < 6) {
            setMessage("Password must contain at least 6 characters!");
            return;
        }

        setIsLoading(true);

        try {
            // Send only the fields required by Spring Boot
            const response = await apiRequest("/api/students", {
                method: "POST",
                body: JSON.stringify({
                    fullName: formData.fullName,
                    email: formData.email,
                    password: formData.password,
                    bio: "",
                }),
            });

            setMessage(
                response.message || "Account created successfully!"
            );

            // Clear the form after successful registration
            setFormData({
                fullName: "",
                email: "",
                password: "",
                confirmPassword: "",
            });

        } catch (error) {
            setMessage(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="register-page">

            {/* Left side: Campusly branding */}
            <div className="register-brand">
                <Link to="/" className="register-logo">
                    <span>C.</span> Campusly
                </Link>

                <div className="register-brand-content">
                    <span className="register-eyebrow">
                        YOUR CAMPUS. YOUR COMMUNITY.
                    </span>

                    <h1>
                        Your people.
                        <br />
                        Your <span>place.</span>
                    </h1>

                    <p>
                        Meet students, share ideas, discover opportunities
                        and make your campus experience count.
                    </p>

                    <div className="register-brand-note">
                        <span>✦</span> Starting at GPREC, expanding everywhere.
                    </div>
                </div>
            </div>

            {/* Right side: Registration form */}
            <div className="register-form-section">
                <div className="register-form-container">

                    <span className="form-eyebrow">
                        JOIN THE COMMUNITY
                    </span>

                    <h2>Create your account</h2>

                    <p className="register-subtitle">
                        Start connecting with your campus today.
                    </p>

                    <form className="register-form" onSubmit={handleSubmit}>

                        <label htmlFor="fullName">Full name</label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="email">College email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={6}
                            required
                        />

                        <label htmlFor="confirmPassword">
                            Confirm password
                        </label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="Enter your password again"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />

                        {/* Show backend or validation feedback */}
                        {message && (
                            <p role="alert" className="register-message">
                                {message}
                            </p>
                        )}

                        <button type="submit" disabled={isLoading}>
                            {isLoading ? "Creating account..." : "Create Account"}
                            <span> →</span>
                        </button>

                    </form>

                    <p className="register-login-link">
                        Already have an account?
                        <Link to="/login"> Log in</Link>
                    </p>

                    <p className="register-terms">
                        By joining Campusly, you agree to our community guidelines.
                    </p>

                </div>
            </div>

        </div>
    );
}

export default Register;


import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/verifyotp.css";

const API_URL = "https://server-he83.onrender.com/api/auth";

const VerifyOTP = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email || "";

    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState(
        location.state?.message || ""
    );

    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);

    const handleVerify = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!email) {
            setError("Email not found. Please register again.");
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            setError("Please enter a valid 6-digit OTP.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/verify-otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    otp
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "OTP verification failed"
                );
            }

            navigate("/login", {
                replace: true,
                state: {
                    message: result.message ||
                        "Email verified successfully! Please login."
                }
            });

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        setError("");
        setMessage("");

        if (!email) {
            setError("Email not found. Please register again.");
            return;
        }

        setResending(true);

        try {
            const response = await fetch(`${API_URL}/resend-otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to resend OTP"
                );
            }

            setMessage(result.message || "A new OTP has been sent.");

        } catch (error) {
            setError(error.message);
        } finally {
            setResending(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>Verify Your Email</h1>

                <p className="auth-subtitle">
                    Enter the 6-digit OTP sent to
                    <strong> {email}</strong>
                </p>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {message && (
                    <div className="success-message">
                        {message}
                    </div>
                )}

                <form onSubmit={handleVerify}>

                    <div className="form-group">
                        <label>Email OTP</label>

                        <input
                            type="text"
                            inputMode="numeric"
                            placeholder="Enter 6-digit OTP"
                            value={otp}
                            onChange={(e) => {
                                const value = e.target.value
                                    .replace(/\D/g, "")
                                    .slice(0, 6);

                                setOtp(value);
                            }}
                            maxLength={6}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading || !email}
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>

                </form>

                <p className="auth-footer">
                    Didn't receive the OTP?
                    {" "}
                    <button
                        type="button"
                        className="resend-button"
                        onClick={handleResendOTP}
                        disabled={resending || !email}
                    >
                        {resending ? "Sending..." : "Resend OTP"}
                    </button>
                </p>

                <p className="auth-footer">
                    <Link to="/register">Back to Register</Link>
                </p>

            </div>
        </div>
    );
};

export default VerifyOTP;

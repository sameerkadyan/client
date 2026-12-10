
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <div className="dashboard-container">

            <header className="dashboard-header">
                <div className="dashboard-brand">
                    <h2>My Dashboard</h2>
                    <span>Account Overview</span>
                </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    <span>↪</span> Logout
                </button>
            </header>

            <main className="dashboard-main">

                <div className="dashboard-welcome">
                    <div className="welcome-icon">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div>
                        <h1>
                            Welcome, {user?.name || "User"}!
                        </h1>

                        <p>
                            You have successfully logged in to your account.
                        </p>
                    </div>
                </div>

                <div className="dashboard-card">

                    <div className="card-heading">
                        <div>
                            <h3>Account Details</h3>
                            <p>Here is your registered account information.</p>
                        </div>

                        <span className="account-status">
                            Active
                        </span>
                    </div>

                    <div className="dashboard-info">

                        <div className="info-item">
                            <span className="info-label">Full Name</span>
                            <p>{user?.name || "Not available"}</p>
                        </div>

                        <div className="info-item">
                            <span className="info-label">Email Address</span>
                            <p>{user?.email || "Not available"}</p>
                        </div>

                        <div className="info-item">
                            <span className="info-label">User ID</span>
                            <p>{user?.id || "Not available"}</p>
                        </div>

                    </div>

                </div>

                <footer className="dashboard-footer">
                    <p>© {new Date().getFullYear()} My Application. All rights reserved.</p>
                </footer>

            </main>
        </div>
    );
};

export default Dashboard;

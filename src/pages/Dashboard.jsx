
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="dashboard-container">

            <main className="dashboard-main">

                {/* PAGE HEADER */}
                <div className="dashboard-page-header">
                    <div>
                        <span className="dashboard-subtitle">
                            ACCOUNT OVERVIEW
                        </span>

                        <h1>Dashboard</h1>

                        <p>Manage and view your account information.</p>
                    </div>

                    <span className="account-status">
                        <span className="status-dot"></span>
                        Active Account
                    </span>
                </div>

                {/* WELCOME SECTION */}
                <section className="dashboard-welcome">

                    <div className="welcome-icon">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div className="welcome-content">
                        <h2>
                            Welcome, {user?.name || "User"}!
                        </h2>

                        <p>
                            You have successfully logged in to your account.
                            Welcome back!
                        </p>
                    </div>

                </section>

                {/* ACCOUNT INFORMATION */}
                <section className="dashboard-card">

                    <div className="card-heading">
                        <div>
                            <h3>Account Details</h3>
                            <p>
                                Your registered account information.
                            </p>
                        </div>

                        <span className="card-icon">▦</span>
                    </div>

                    <div className="dashboard-info">

                        <div className="info-item">
                            <span className="info-label">
                                FULL NAME
                            </span>

                            <p>{user?.name || "Not available"}</p>
                        </div>

                        <div className="info-item">
                            <span className="info-label">
                                EMAIL ADDRESS
                            </span>

                            <p>{user?.email || "Not available"}</p>
                        </div>

                        <div className="info-item">
                            <span className="info-label">
                                USER ID
                            </span>

                            <p>{user?.id || user?._id || "Not available"}</p>
                        </div>

                    </div>

                </section>

                {/* FOOTER */}
                <footer className="dashboard-footer">
                    <p>
                        © {new Date().getFullYear()} MyApp.
                        All rights reserved.
                    </p>
                </footer>

            </main>
        </div>
    );
};

export default Dashboard;

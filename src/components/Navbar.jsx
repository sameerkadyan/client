
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const handleLogout = () => {
        setProfileOpen(false);
        setMenuOpen(false);
        logout();
        navigate("/login", { replace: true });
    };

    const closeMenus = () => {
        setMenuOpen(false);
        setProfileOpen(false);
    };

    const initial = user?.name?.charAt(0)?.toUpperCase() || "U";

    return (
        <nav className="navbar">
            <div className="navbar-container">

                {/* BRAND */}
                <Link to="/" className="navbar-brand" onClick={closeMenus}>
                    <span className="brand-icon">S</span>
                    <span className="brand-name">Sameer kadyan</span>
                </Link>

                {/* MOBILE MENU */}
                <button
                    className={`menu-toggle ${menuOpen ? "open" : ""}`}
                    onClick={() => {
                        setMenuOpen(!menuOpen);
                        setProfileOpen(false);
                    }}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* NAVIGATION */}
                <div className={`navbar-menu ${menuOpen ? "show" : ""}`}>

                    <div className="navbar-nav">
                        <Link to="/" onClick={closeMenus}>
                            Home
                        </Link>

                        {token && (
                            <Link to="/dashboard" onClick={closeMenus}>
                                Dashboard
                            </Link>
                        )}
                    </div>

                    {/* AUTH SECTION */}
                    <div className="navbar-actions">

                        {token && user ? (
                            <div className="profile-container">

                                <button
                                    className="profile-trigger"
                                    onClick={() => setProfileOpen(!profileOpen)}
                                    aria-expanded={profileOpen}
                                >
                                    <span className="profile-avatar">
                                        {initial}
                                    </span>

                                    <span className="profile-username">
                                        {user.name || "User"}
                                    </span>

                                    <span className={`profile-chevron ${profileOpen ? "rotated" : ""}`}>
                                        ▼
                                    </span>
                                </button>

                                {profileOpen && (
                                    <div className="profile-menu">

                                        <div className="profile-menu-header">
                                            <span className="profile-avatar large">
                                                {initial}
                                            </span>

                                            <div className="profile-user-info">
                                                <strong>{user.name || "User"}</strong>
                                                <span>
                                                    {user.email || user.mobile || "Account"}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="profile-menu-divider"></div>

                                        <Link
                                            to="/dashboard"
                                            onClick={closeMenus}
                                            className="profile-menu-link"
                                        >
                                            <span>▦</span>
                                            My Dashboard
                                        </Link>

                                        <button
                                            onClick={handleLogout}
                                            className="profile-logout"
                                        >
                                            <span>↪</span>
                                            Logout
                                        </button>

                                    </div>
                                )}

                            </div>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="navbar-login"
                                    onClick={closeMenus}
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="navbar-register"
                                    onClick={closeMenus}
                                >
                                    Create Account
                                </Link>

                                <ThemeToggle/>
                            </>
                        )}

                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

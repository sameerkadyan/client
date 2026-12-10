
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                MyApp
            </Link>

            <div className="navbar-links">
                {user ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>

                        <span className="navbar-user">
                            Hi, {user.name}
                        </span>

                        <button
                            className="nav-btn logout-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-login">
                            Login
                        </Link>

                        <Link to="/register" className="nav-btn">
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

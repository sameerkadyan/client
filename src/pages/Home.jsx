
import { Link } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
    return (
        <main className="home-page">

            {/* HERO SECTION */}
            <section className="hero-section">
                <div className="hero-container">

                    <div className="hero-content">

                        <span className="hero-badge">
                            ✦ Welcome to MyApp
                        </span>

                        <h1>
                            Make Your Digital
                            <span> Experience Better.</span>
                        </h1>

                        <p className="hero-description">
                            Discover a simple, secure and powerful
                            platform designed to make your everyday
                            experience easier and more productive.
                        </p>

                        <div className="hero-actions">
                            <Link
                                to="/register"
                                className="hero-btn primary-btn"
                            >
                                Get Started
                                <span>→</span>
                            </Link>

                            <Link
                                to="/login"
                                className="hero-btn secondary-btn"
                            >
                                Sign In
                            </Link>
                        </div>

                        <div className="hero-trust">
                            <span>✓</span>
                            Simple to use
                            <span className="trust-divider">•</span>
                            <span>✓</span>
                            Secure experience
                        </div>

                    </div>

                    {/* HERO VISUAL */}
                    <div className="hero-visual">

                        <div className="visual-circle circle-one"></div>
                        <div className="visual-circle circle-two"></div>

                        <div className="visual-card">

                            <div className="visual-card-header">
                                <div className="visual-logo">M</div>

                                <div>
                                    <h3>MyApp</h3>
                                    <span>Your personal space</span>
                                </div>

                                <span className="visual-status"></span>
                            </div>

                            <div className="visual-welcome">
                                <span>WELCOME BACK</span>
                                <h2>Hello, User! 👋</h2>
                                <p>Everything is looking great.</p>
                            </div>

                            <div className="visual-stats">

                                <div className="visual-stat">
                                    <div className="stat-icon blue">◈</div>
                                    <div>
                                        <strong>Simple</strong>
                                        <span>Easy experience</span>
                                    </div>
                                </div>

                                <div className="visual-stat">
                                    <div className="stat-icon purple">✦</div>
                                    <div>
                                        <strong>Powerful</strong>
                                        <span>Smart platform</span>
                                    </div>
                                </div>

                            </div>

                            <div className="visual-bottom">
                                <span>✦</span>
                                Your journey starts here.
                            </div>

                        </div>

                    </div>

                </div>
            </section>

            {/* FEATURES SECTION */}
            <section className="features-section">

                <div className="section-heading">
                    <span>WHY MYAPP?</span>

                    <h2>
                        Everything starts with
                        <span> a better experience.</span>
                    </h2>

                    <p>
                        A platform built around simplicity,
                        security and convenience.
                    </p>
                </div>

                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon blue-icon">
                            🔐
                        </div>

                        <h3>Secure Account</h3>

                        <p>
                            Keep your account protected with
                            secure authentication and reliable
                            account access.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon purple-icon">
                            ⚡
                        </div>

                        <h3>Simple Experience</h3>

                        <p>
                            Enjoy a clean and intuitive interface
                            designed to make everything easier.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon green-icon">
                            🚀
                        </div>

                        <h3>Built for You</h3>

                        <p>
                            Access your personal dashboard
                            and manage your account in one place.
                        </p>
                    </div>

                </div>

            </section>

            {/* CTA SECTION */}
            <section className="cta-section">

                <div className="cta-content">
                    <h2>Ready to get started?</h2>

                    <p>
                        Create your account and explore
                        everything MyApp has to offer.
                    </p>

                    <Link to="/register" className="cta-button">
                        Create Your Account →
                    </Link>
                </div>

            </section>

            {/* FOOTER */}
            <footer className="home-footer">
                <div className="footer-content">

                    <Link to="/" className="footer-brand">
                        <span>M</span>
                        MyApp
                    </Link>

                    <p>
                        © {new Date().getFullYear()} MyApp.
                        All rights reserved.
                    </p>

                </div>
            </footer>

        </main>
    );
};

export default Home;

import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
    const navigate = useNavigate();

    const features = [
        {
            icon: '👥',
            title: 'Employee Management',
            description: 'Efficiently manage employee profiles, credentials, and organizational hierarchy with ease.'
        },
        {
            icon: '📊',
            title: 'Real-time Monitoring',
            description: 'Track employee activities, login times, and task completion in real-time for better productivity.'
        },
        {
            icon: '📅',
            title: 'Leave Management',
            description: 'Streamline leave requests, approvals, and tracking with our intuitive leave management system.'
        },
        {
            icon: '📈',
            title: 'Analytics & Reports',
            description: 'Generate comprehensive reports and gain insights into workforce productivity and performance.'
        },
        {
            icon: '🔒',
            title: 'Secure & Reliable',
            description: 'Enterprise-grade security ensuring your sensitive employee data is always protected.'
        },
        {
            icon: '⚡',
            title: 'Fast & Responsive',
            description: 'Lightning-fast performance with a modern, responsive interface that works on all devices.'
        }
    ];

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content fade-in">
                    <h1 className="hero-title">Welcome to Cogninode Technologies</h1>
                    <p className="hero-subtitle">
                        Smart Employee Monitoring Solutions for Modern Businesses
                    </p>
                    <p className="hero-description">
                        Empower your organization with cutting-edge employee monitoring and management tools.
                        Streamline workflows, boost productivity, and make data-driven decisions with confidence.
                    </p>
                    <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
                        Get Started
                    </button>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Why Choose Cogninode?</h2>
                    <p className="section-subtitle">
                        Comprehensive features designed to transform your employee management experience
                    </p>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card card" style={{ animationDelay: `${index * 0.1}s` }}>
                                <div className="feature-icon">{feature.icon}</div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h4>Cogninode Technologies</h4>
                            <p>Leading the future of employee monitoring and management solutions.</p>
                        </div>
                        <div className="footer-section">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><a href="#features">Features</a></li>
                                <li><a href="#about">About Us</a></li>
                                <li><a href="#contact">Contact</a></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h4>Contact</h4>
                            <p>Email: info@cogninode.com</p>
                            <p>Phone: +1 (555) 123-4567</p>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2024 Cogninode Technologies. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;

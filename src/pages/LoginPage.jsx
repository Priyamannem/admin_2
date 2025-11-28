import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

function LoginPage({ onLogin }) {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');

    // Dummy credentials
    const validCredentials = [
        { username: 'Sanjay', password: 'cogninode' },
        { username: 'Sravan', password: 'cogninode' }
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError(''); // Clear error when user types
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate credentials
        const isValid = validCredentials.some(
            cred => cred.username === formData.username && cred.password === formData.password
        );

        if (isValid) {
            onLogin(formData.username);
            navigate('/dashboard');
        } else {
            setError('Invalid username or password. Please try again.');
        }
    };

    return (
        <div className="login-page">
            <div className="login-container fade-in">
                <div className="login-header">
                    <h1 className="login-title">Cogninode</h1>
                    <p className="login-subtitle">Employee Monitoring System</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <h2 className="form-title">Admin Login</h2>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="username" className="label">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            className="input"
                            placeholder="Enter your username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className="label">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="input"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg login-btn">
                        Sign In
                    </button>

                    <div className="login-footer">
                        <p className="demo-credentials">
                            <strong>Demo Credentials:</strong><br />
                            Username: Sanjay | Password: cogninode<br />
                            Username: Sravan | Password: cogninode
                        </p>
                    </div>
                </form>

                <button
                    className="back-btn"
                    onClick={() => navigate('/')}
                >
                    ← Back to Home
                </button>
            </div>
        </div>
    );
}

export default LoginPage;

import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import AddEmployee from '../components/AddEmployee';
import EmployeeMonitoring from '../components/EmployeeMonitoring';
import LeaveRequests from '../components/LeaveRequests';
import EmployeeDetails from '../components/EmployeeDetails';
import './Dashboard.css';

function Dashboard({ currentUser, onLogout }) {
    const [activeFeature, setActiveFeature] = useState('monitoring');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [theme, setTheme] = useState('light');

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const toggleSettings = () => {
        setSettingsOpen(!settingsOpen);
    };

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    const handleLogout = () => {
        onLogout();
    };

    const renderContent = () => {
        switch (activeFeature) {
            case 'add-employee':
                return <AddEmployee />;
            case 'monitoring':
                return <EmployeeMonitoring />;
            case 'leave-requests':
                return <LeaveRequests />;
            case 'employee-details':
                return <EmployeeDetails />;
            default:
                return <EmployeeMonitoring />;
        }
    };

    return (
        <div className="dashboard">
            {/* Sidebar */}
            <Sidebar
                isOpen={sidebarOpen}
                activeFeature={activeFeature}
                setActiveFeature={setActiveFeature}
                toggleSidebar={toggleSidebar}
            />

            {/* Main Content */}
            <div className={`dashboard-main ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
                {/* Top Navigation Bar */}
                <header className="dashboard-header">
                    <div className="header-left">
                        <button className="menu-toggle" onClick={toggleSidebar}>
                            ☰
                        </button>
                        <h2 className="dashboard-title">Cogninode Dashboard</h2>
                    </div>

                    <div className="header-right">
                        <div className="admin-profile" onClick={toggleSettings}>
                            <div className="profile-avatar">
                                {currentUser?.username?.charAt(0).toUpperCase()}
                            </div>
                            <span className="profile-name">{currentUser?.username}</span>
                            <span className="dropdown-arrow">▼</span>
                        </div>

                        {/* Settings Dropdown */}
                        {settingsOpen && (
                            <div className="settings-dropdown fade-in">
                                <div className="dropdown-item">
                                    <span>Account Settings</span>
                                </div>
                                <div className="dropdown-item" onClick={toggleTheme}>
                                    <span>Dark Mode</span>
                                    <div className={`toggle-switch ${theme === 'dark' ? 'active' : ''}`}>
                                        <div className="toggle-slider"></div>
                                    </div>
                                </div>
                                <div className="dropdown-divider"></div>
                                <div className="dropdown-item logout" onClick={handleLogout}>
                                    <span>Logout</span>
                                </div>
                            </div>
                        )}
                    </div>
                </header>

                {/* Content Area */}
                <main className="dashboard-content">
                    {renderContent()}
                </main>
            </div>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div className="sidebar-overlay" onClick={toggleSidebar}></div>
            )}
        </div>
    );
}

export default Dashboard;

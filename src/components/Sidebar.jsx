import './Sidebar.css';

function Sidebar({ isOpen, activeFeature, setActiveFeature, toggleSidebar }) {
    const features = [
        { id: 'monitoring', icon: '📊', label: 'Employee Monitoring' },
        { id: 'add-employee', icon: '➕', label: 'Add Employee' },
        { id: 'leave-requests', icon: '📅', label: 'Leave Requests' },
        { id: 'employee-details', icon: '👥', label: 'Employee Details' }
    ];

    return (
        <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
            <div className="sidebar-header">
                <h3 className="sidebar-title">Features</h3>
            </div>

            <nav className="sidebar-nav">
                {features.map((feature) => (
                    <button
                        key={feature.id}
                        className={`sidebar-item ${activeFeature === feature.id ? 'active' : ''}`}
                        onClick={() => {
                            setActiveFeature(feature.id);
                            // Close sidebar on mobile after selection
                            if (window.innerWidth <= 768) {
                                toggleSidebar();
                            }
                        }}
                    >
                        <span className="sidebar-icon">{feature.icon}</span>
                        <span className="sidebar-label">{feature.label}</span>
                    </button>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;

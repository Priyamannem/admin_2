import './EmployeeMonitoring.css';

function EmployeeMonitoring() {
    // Static example data
    const monitoringData = [
        {
            id: 1,
            name: 'Rajesh Kumar',
            loginTime: '09:00 AM',
            logoutTime: '06:00 PM',
            workingDuration: '9h 00m',
            taskCompletion: '95%',
            status: 'active'
        },
        {
            id: 2,
            name: 'Priya Sharma',
            loginTime: '08:45 AM',
            logoutTime: '05:45 PM',
            workingDuration: '9h 00m',
            taskCompletion: '88%',
            status: 'active'
        },
        {
            id: 3,
            name: 'Amit Patel',
            loginTime: '09:15 AM',
            logoutTime: '06:30 PM',
            workingDuration: '9h 15m',
            taskCompletion: '92%',
            status: 'active'
        },
        {
            id: 4,
            name: 'Sneha Reddy',
            loginTime: '09:00 AM',
            logoutTime: '06:15 PM',
            workingDuration: '9h 15m',
            taskCompletion: '97%',
            status: 'active'
        },
        {
            id: 5,
            name: 'Vikram Singh',
            loginTime: '08:30 AM',
            logoutTime: '05:30 PM',
            workingDuration: '9h 00m',
            taskCompletion: '85%',
            status: 'active'
        },
        {
            id: 6,
            name: 'Ananya Iyer',
            loginTime: '09:30 AM',
            logoutTime: '--',
            workingDuration: 'In Progress',
            taskCompletion: '78%',
            status: 'online'
        }
    ];

    return (
        <div className="employee-monitoring fade-in">
            <div className="page-header">
                <h2 className="page-title">Employee Monitoring</h2>
                <p className="page-subtitle">Real-time tracking of employee activities and productivity</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card card">
                    <div className="stat-icon">👥</div>
                    <div className="stat-content">
                        <h3 className="stat-value">6</h3>
                        <p className="stat-label">Total Employees</p>
                    </div>
                </div>

                <div className="stat-card card">
                    <div className="stat-icon">✅</div>
                    <div className="stat-content">
                        <h3 className="stat-value">5</h3>
                        <p className="stat-label">Active Today</p>
                    </div>
                </div>

                <div className="stat-card card">
                    <div className="stat-icon">⏱️</div>
                    <div className="stat-content">
                        <h3 className="stat-value">9h 05m</h3>
                        <p className="stat-label">Avg. Work Time</p>
                    </div>
                </div>

                <div className="stat-card card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-content">
                        <h3 className="stat-value">89%</h3>
                        <p className="stat-label">Avg. Completion</p>
                    </div>
                </div>
            </div>

            <div className="table-container card">
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Employee Name</th>
                                <th>Login Time</th>
                                <th>Logout Time</th>
                                <th>Working Duration</th>
                                <th>Task Completion</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {monitoringData.map((employee) => (
                                <tr key={employee.id}>
                                    <td className="employee-name">{employee.name}</td>
                                    <td>{employee.loginTime}</td>
                                    <td>{employee.logoutTime}</td>
                                    <td>{employee.workingDuration}</td>
                                    <td>
                                        <div className="progress-container">
                                            <div className="progress-bar">
                                                <div
                                                    className="progress-fill"
                                                    style={{ width: employee.taskCompletion }}
                                                ></div>
                                            </div>
                                            <span className="progress-text">{employee.taskCompletion}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${employee.status}`}>
                                            {employee.status === 'online' ? '🟢 Online' : '✓ Completed'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default EmployeeMonitoring;

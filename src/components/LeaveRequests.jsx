import { useState } from 'react';
import './LeaveRequests.css';

function LeaveRequests() {
    const [requests, setRequests] = useState([
        {
            id: 1,
            employeeName: 'Rajesh Kumar',
            leaveType: 'Sick Leave',
            startDate: '2024-12-01',
            endDate: '2024-12-03',
            days: 3,
            reason: 'Medical treatment and recovery',
            status: 'pending'
        },
        {
            id: 2,
            employeeName: 'Priya Sharma',
            leaveType: 'Casual Leave',
            startDate: '2024-12-05',
            endDate: '2024-12-06',
            days: 2,
            reason: 'Personal work',
            status: 'pending'
        },
        {
            id: 3,
            employeeName: 'Amit Patel',
            leaveType: 'Vacation',
            startDate: '2024-12-10',
            endDate: '2024-12-15',
            days: 6,
            reason: 'Family vacation',
            status: 'pending'
        },
        {
            id: 4,
            employeeName: 'Sneha Reddy',
            leaveType: 'Sick Leave',
            startDate: '2024-11-28',
            endDate: '2024-11-29',
            days: 2,
            reason: 'Fever and cold',
            status: 'approved'
        },
        {
            id: 5,
            employeeName: 'Vikram Singh',
            leaveType: 'Casual Leave',
            startDate: '2024-11-25',
            endDate: '2024-11-25',
            days: 1,
            reason: 'Personal emergency',
            status: 'rejected'
        }
    ]);

    const handleAccept = (id) => {
        setRequests(requests.map(req =>
            req.id === id ? { ...req, status: 'approved' } : req
        ));
    };

    const handleReject = (id) => {
        setRequests(requests.map(req =>
            req.id === id ? { ...req, status: 'rejected' } : req
        ));
    };

    const pendingRequests = requests.filter(req => req.status === 'pending');
    const processedRequests = requests.filter(req => req.status !== 'pending');

    return (
        <div className="leave-requests fade-in">
            <div className="page-header">
                <h2 className="page-title">Leave Requests</h2>
                <p className="page-subtitle">Review and manage employee leave requests</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card card">
                    <div className="stat-icon">📋</div>
                    <div className="stat-content">
                        <h3 className="stat-value">{pendingRequests.length}</h3>
                        <p className="stat-label">Pending Requests</p>
                    </div>
                </div>

                <div className="stat-card card">
                    <div className="stat-icon">✅</div>
                    <div className="stat-content">
                        <h3 className="stat-value">{requests.filter(r => r.status === 'approved').length}</h3>
                        <p className="stat-label">Approved</p>
                    </div>
                </div>

                <div className="stat-card card">
                    <div className="stat-icon">❌</div>
                    <div className="stat-content">
                        <h3 className="stat-value">{requests.filter(r => r.status === 'rejected').length}</h3>
                        <p className="stat-label">Rejected</p>
                    </div>
                </div>
            </div>

            {/* Pending Requests */}
            {pendingRequests.length > 0 && (
                <div className="requests-section">
                    <h3 className="section-title">Pending Requests</h3>
                    <div className="requests-grid">
                        {pendingRequests.map((request) => (
                            <div key={request.id} className="request-card card">
                                <div className="request-header">
                                    <h4 className="employee-name">{request.employeeName}</h4>
                                    <span className="leave-type-badge">{request.leaveType}</span>
                                </div>

                                <div className="request-details">
                                    <div className="detail-row">
                                        <span className="detail-label">📅 Duration:</span>
                                        <span className="detail-value">{request.days} day(s)</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">📆 From:</span>
                                        <span className="detail-value">{new Date(request.startDate).toLocaleDateString()}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">📆 To:</span>
                                        <span className="detail-value">{new Date(request.endDate).toLocaleDateString()}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">💬 Reason:</span>
                                        <span className="detail-value">{request.reason}</span>
                                    </div>
                                </div>

                                <div className="request-actions">
                                    <button
                                        className="btn btn-success btn-sm"
                                        onClick={() => handleAccept(request.id)}
                                    >
                                        ✓ Accept
                                    </button>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleReject(request.id)}
                                    >
                                        ✗ Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Processed Requests */}
            {processedRequests.length > 0 && (
                <div className="requests-section">
                    <h3 className="section-title">Processed Requests</h3>
                    <div className="requests-grid">
                        {processedRequests.map((request) => (
                            <div key={request.id} className="request-card card processed">
                                <div className="request-header">
                                    <h4 className="employee-name">{request.employeeName}</h4>
                                    <span className={`status-badge ${request.status}`}>
                                        {request.status === 'approved' ? '✓ Approved' : '✗ Rejected'}
                                    </span>
                                </div>

                                <div className="request-details">
                                    <div className="detail-row">
                                        <span className="detail-label">📅 Duration:</span>
                                        <span className="detail-value">{request.days} day(s)</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">📆 Dates:</span>
                                        <span className="detail-value">
                                            {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default LeaveRequests;

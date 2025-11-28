import { useState } from 'react';
import './EmployeeDetails.css';

function EmployeeDetails() {
    const [employees, setEmployees] = useState([
        {
            id: 1,
            employeeId: 'EMP001',
            name: 'Rajesh Kumar',
            email: 'rajesh.kumar@cogninode.com',
            phone: '+91 98765 43210',
            department: 'Engineering',
            position: 'Senior Software Engineer',
            joinDate: '2022-01-15'
        },
        {
            id: 2,
            employeeId: 'EMP002',
            name: 'Priya Sharma',
            email: 'priya.sharma@cogninode.com',
            phone: '+91 98765 43211',
            department: 'Marketing',
            position: 'Marketing Manager',
            joinDate: '2021-06-20'
        },
        {
            id: 3,
            employeeId: 'EMP003',
            name: 'Amit Patel',
            email: 'amit.patel@cogninode.com',
            phone: '+91 98765 43212',
            department: 'Sales',
            position: 'Sales Executive',
            joinDate: '2023-03-10'
        },
        {
            id: 4,
            employeeId: 'EMP004',
            name: 'Sneha Reddy',
            email: 'sneha.reddy@cogninode.com',
            phone: '+91 98765 43213',
            department: 'HR',
            position: 'HR Specialist',
            joinDate: '2022-08-05'
        },
        {
            id: 5,
            employeeId: 'EMP005',
            name: 'Vikram Singh',
            email: 'vikram.singh@cogninode.com',
            phone: '+91 98765 43214',
            department: 'Finance',
            position: 'Financial Analyst',
            joinDate: '2021-11-12'
        },
        {
            id: 6,
            employeeId: 'EMP006',
            name: 'Ananya Iyer',
            email: 'ananya.iyer@cogninode.com',
            phone: '+91 98765 43215',
            department: 'Engineering',
            position: 'Software Engineer',
            joinDate: '2023-07-01'
        }
    ]);

    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    const handleEdit = (employee) => {
        setEditingId(employee.id);
        setEditForm(employee);
    };

    const handleSave = () => {
        setEmployees(employees.map(emp =>
            emp.id === editingId ? editForm : emp
        ));
        setEditingId(null);
        setEditForm({});
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditForm({});
    };

    const handleRemove = (id) => {
        if (window.confirm('Are you sure you want to remove this employee?')) {
            setEmployees(employees.filter(emp => emp.id !== id));
        }
    };

    const handleChange = (e) => {
        setEditForm({
            ...editForm,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="employee-details fade-in">
            <div className="page-header">
                <h2 className="page-title">Employee Details</h2>
                <p className="page-subtitle">View and manage employee information</p>
            </div>

            <div className="stat-card card">
                <div className="stat-icon">👥</div>
                <div className="stat-content">
                    <h3 className="stat-value">{employees.length}</h3>
                    <p className="stat-label">Total Employees</p>
                </div>
            </div>

            <div className="employees-list">
                {employees.map((employee) => (
                    <div key={employee.id} className="employee-card card">
                        {editingId === employee.id ? (
                            // Edit Mode
                            <div className="edit-form">
                                <div className="form-header">
                                    <h4>Edit Employee Details</h4>
                                </div>

                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="label">Employee ID</label>
                                        <input
                                            type="text"
                                            name="employeeId"
                                            className="input"
                                            value={editForm.employeeId}
                                            onChange={handleChange}
                                            disabled
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="label">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="input"
                                            value={editForm.name}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="label">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="input"
                                            value={editForm.email}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="label">Phone</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            className="input"
                                            value={editForm.phone}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="label">Department</label>
                                        <select
                                            name="department"
                                            className="input"
                                            value={editForm.department}
                                            onChange={handleChange}
                                        >
                                            <option value="Engineering">Engineering</option>
                                            <option value="Marketing">Marketing</option>
                                            <option value="Sales">Sales</option>
                                            <option value="HR">Human Resources</option>
                                            <option value="Finance">Finance</option>
                                            <option value="Operations">Operations</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="label">Position</label>
                                        <input
                                            type="text"
                                            name="position"
                                            className="input"
                                            value={editForm.position}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button className="btn btn-success btn-sm" onClick={handleSave}>
                                        ✓ Save Changes
                                    </button>
                                    <button className="btn btn-secondary btn-sm" onClick={handleCancel}>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            // View Mode
                            <>
                                <div className="employee-header">
                                    <div className="employee-avatar">
                                        {employee.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="employee-info">
                                        <h4 className="employee-name">{employee.name}</h4>
                                        <p className="employee-id">{employee.employeeId}</p>
                                    </div>
                                </div>

                                <div className="employee-details-grid">
                                    <div className="detail-item">
                                        <span className="detail-icon">📧</span>
                                        <div>
                                            <p className="detail-label">Email</p>
                                            <p className="detail-value">{employee.email}</p>
                                        </div>
                                    </div>

                                    <div className="detail-item">
                                        <span className="detail-icon">📱</span>
                                        <div>
                                            <p className="detail-label">Phone</p>
                                            <p className="detail-value">{employee.phone}</p>
                                        </div>
                                    </div>

                                    <div className="detail-item">
                                        <span className="detail-icon">🏢</span>
                                        <div>
                                            <p className="detail-label">Department</p>
                                            <p className="detail-value">{employee.department}</p>
                                        </div>
                                    </div>

                                    <div className="detail-item">
                                        <span className="detail-icon">💼</span>
                                        <div>
                                            <p className="detail-label">Position</p>
                                            <p className="detail-value">{employee.position}</p>
                                        </div>
                                    </div>

                                    <div className="detail-item">
                                        <span className="detail-icon">📅</span>
                                        <div>
                                            <p className="detail-label">Join Date</p>
                                            <p className="detail-value">{new Date(employee.joinDate).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="employee-actions">
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => handleEdit(employee)}
                                    >
                                        ✏️ Edit
                                    </button>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleRemove(employee.id)}
                                    >
                                        🗑️ Remove
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default EmployeeDetails;

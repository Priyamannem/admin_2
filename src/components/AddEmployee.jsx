import { useState } from 'react';
import './AddEmployee.css';

function AddEmployee() {
    const [formData, setFormData] = useState({
        employeeId: '',
        name: '',
        email: '',
        phone: '',
        department: '',
        position: '',
        joinDate: ''
    });
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Show success message
        setSuccess(true);

        // Reset form after 2 seconds
        setTimeout(() => {
            setFormData({
                employeeId: '',
                name: '',
                email: '',
                phone: '',
                department: '',
                position: '',
                joinDate: ''
            });
            setSuccess(false);
        }, 2000);
    };

    return (
        <div className="add-employee fade-in">
            <div className="page-header">
                <h2 className="page-title">Add New Employee</h2>
                <p className="page-subtitle">Fill in the details to add a new employee to the system</p>
            </div>

            {success && (
                <div className="success-message">
                    ✓ Employee added successfully!
                </div>
            )}

            <div className="form-container card">
                <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="employeeId" className="label">Employee ID *</label>
                            <input
                                type="text"
                                id="employeeId"
                                name="employeeId"
                                className="input"
                                placeholder="e.g., EMP001"
                                value={formData.employeeId}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="name" className="label">Full Name *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="input"
                                placeholder="e.g., John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="email" className="label">Email Address *</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="input"
                                placeholder="e.g., john.doe@cogninode.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone" className="label">Phone Number *</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                className="input"
                                placeholder="e.g., +1 (555) 123-4567"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="department" className="label">Department *</label>
                            <select
                                id="department"
                                name="department"
                                className="input"
                                value={formData.department}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Department</option>
                                <option value="Engineering">Engineering</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Sales">Sales</option>
                                <option value="HR">Human Resources</option>
                                <option value="Finance">Finance</option>
                                <option value="Operations">Operations</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="position" className="label">Position *</label>
                            <input
                                type="text"
                                id="position"
                                name="position"
                                className="input"
                                placeholder="e.g., Software Engineer"
                                value={formData.position}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="joinDate" className="label">Join Date *</label>
                            <input
                                type="date"
                                id="joinDate"
                                name="joinDate"
                                className="input"
                                value={formData.joinDate}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary">
                            Add Employee
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={() => setFormData({
                            employeeId: '',
                            name: '',
                            email: '',
                            phone: '',
                            department: '',
                            position: '',
                            joinDate: ''
                        })}>
                            Reset Form
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddEmployee;

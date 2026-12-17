
import { useEffect, useState } from "react";

function EmployeeUpdate({ employee, onUpdateEmployee, onCancel }) {

    const [formData, setFormData] = useState(employee);

    useEffect(() => {
        setFormData(employee);
    }, [employee]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onUpdateEmployee({
            ...formData,
            salary: Number(formData.salary)
        });
    };

    return (
        <div className="employee-form">

            <h2>Update Employee</h2>

            <form onSubmit={handleSubmit}>

                <input name="firstName" value={formData.firstName} onChange={handleChange} required />

                <input name="lastName" value={formData.lastName} onChange={handleChange} required />

                <input name="email" type="email" value={formData.email} onChange={handleChange} required />

                <input name="department" value={formData.department} onChange={handleChange} required />

                <input name="salary" type="number" value={formData.salary} onChange={handleChange} required />

                <button type="submit">Update Employee</button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default EmployeeUpdate;

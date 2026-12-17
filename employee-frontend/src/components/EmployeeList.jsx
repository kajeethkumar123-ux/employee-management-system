
function EmployeeList({ employees, onDeleteEmployee, onEditEmployee }) {

    return (
        <div className="employee-list">

            <h2>Employee List</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {employees.map((emp) => (

                        <tr key={emp.id}>
                            <td>{emp.id}</td>
                            <td>{emp.firstName}</td>
                            <td>{emp.lastName}</td>
                            <td>{emp.email}</td>
                            <td>{emp.department}</td>
                            <td>{emp.salary}</td>

                            <td>
                                <button
                                    onClick={() => onEditEmployee(emp)}
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => onDeleteEmployee(emp.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>

                    ))}

                    {employees.length === 0 && (
                        <tr>
                            <td colSpan="7">No employees found</td>
                        </tr>
                    )}

                </tbody>
            </table>

        </div>
    );
}

export default EmployeeList;

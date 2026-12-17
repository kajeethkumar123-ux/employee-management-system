
import { useEffect, useState } from "react";

import EmployeeForm from "./components/EmployeeForm.jsx"
import EmployeeList from "./components/EmployeeList.jsx";
import EmployeeUpdate from "./components/EmployeeUpdate.jsx";

import {
    getEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee
} from "./services/EmployeeService.js";

import "./App.css";

function App() {

    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [search, setSearch] = useState("");

    const loadEmployees = async () => {
        try {
            const response = await getEmployees();
            setEmployees(response.data);
        } catch (error) {
            console.error("Loading error:", error);
        }
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    const handleAddEmployee = async (employee) => {
        try {
            await addEmployee(employee);
            await loadEmployees();
        } catch (error) {
            console.error("Add error:", error);
        }
    };

    const handleDeleteEmployee = async (id) => {
        if (!window.confirm("Delete this employee?")) return;

        try {
            await deleteEmployee(id);
            await loadEmployees();
        } catch (error) {
            console.error("Delete error:", error);
        }
    };

    const handleUpdateEmployee = async (employee) => {
        try {
            await updateEmployee(employee.id, employee);
            setSelectedEmployee(null);
            await loadEmployees();
        } catch (error) {
            console.error("Update error:", error);
        }
    };

    const filteredEmployees = employees.filter((emp) =>
        `${emp.firstName} ${emp.lastName} ${emp.email}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="container">

            <h1>Employee Management System</h1>

            <input
                className="search"
                type="text"
                placeholder="Search employees..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {selectedEmployee ? (
                <EmployeeUpdate
                    employee={selectedEmployee}
                    onUpdateEmployee={handleUpdateEmployee}
                    onCancel={() => setSelectedEmployee(null)}
                />
            ) : (
                <EmployeeForm
                    onAddEmployee={handleAddEmployee}
                />
            )}

            <EmployeeList
                employees={filteredEmployees}
                onDeleteEmployee={handleDeleteEmployee}
                onEditEmployee={setSelectedEmployee}
            />

        </div>
    );
}

export default App;

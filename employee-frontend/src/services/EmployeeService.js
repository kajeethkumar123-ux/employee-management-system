
import axios from "axios";

const API_URL = "http://localhost:8080/api/employees";

// Get all employees
export const getEmployees = () => {
    return axios.get(API_URL);
};

// Add employee
export const addEmployee = (employee) => {
    return axios.post(API_URL, employee);
};

// Update employee
export const updateEmployee = (id, employee) => {
    return axios.put(`${API_URL}/${id}`, employee);
};

// Delete employee
export const deleteEmployee = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

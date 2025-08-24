// src/pages/EmployeePage.tsx
import React, { useEffect, useState } from "react";
import { employeeService, type Employee } from "../services/employeeService";

export default function EmployeePage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [form, setForm] = useState<Employee>({
    fullName: "",
    email: "",
    phoneNumber: "",
    gender: "MALE",
    password: "",
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchEmployees = async () => {
    try {
      const res = await employeeService.getAll(page, 5);
      setEmployees(res.data.data.employees); // lấy list từ "data.employees"
      setTotalPages(res.data.data.totalPages); // phân trang
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [page]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await employeeService.update(editingId, form);
        setEditingId(null);
      } else {
        await employeeService.create(form);
      }
      setForm({
        fullName: "",
        email: "",
        phoneNumber: "",
        gender: "MALE",
        password: "",
      });
      fetchEmployees();
    } catch (err) {
      console.error("Error saving employee:", err);
    }
  };

  const handleEdit = (emp: Employee) => {
    setEditingId(emp.id!);
    // Không gán password cũ vào form
    setForm({
      id: emp.id,
      fullName: emp.fullName,
      email: emp.email,
      phoneNumber: emp.phoneNumber,
      gender: emp.gender,
      password: "",
    });
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (window.confirm("Bạn có chắc muốn xóa?")) {
      await employeeService.remove(id);
      fetchEmployees();
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Employee CRUD</h2>

      {/* Form thêm / sửa */}
      <form onSubmit={handleSubmit} className="space-y-2 mb-6 border p-4 rounded">
        <input
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          className="border p-2 rounded w-full"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2 rounded w-full"
          required
          disabled={!!editingId} // không cho sửa email khi update
        />
        <input
          name="phoneNumber"
          value={form.phoneNumber}
          onChange={handleChange}
          placeholder="Phone Number"
          className="border p-2 rounded w-full"
        />
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        >
          <option value="MALE">Nam</option>
          <option value="FEMALE">Nữ</option>
          <option value="OTHER">Khác</option>
        </select>
        {!editingId && (
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="border p-2 rounded w-full"
            required
          />
        )}
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      {/* Table danh sách */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Full Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">Gender</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td className="border p-2">{emp.id}</td>
              <td className="border p-2">{emp.fullName}</td>
              <td className="border p-2">{emp.email}</td>
              <td className="border p-2">{emp.phoneNumber}</td>
              <td className="border p-2">{emp.gender}</td>
              <td className="border p-2 space-x-2">
                <button
                  onClick={() => handleEdit(emp)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(emp.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="mt-4 flex gap-2">
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded"
        >
          Previous
        </button>
        <span>
          Page {page + 1} / {totalPages}
        </span>
        <button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}

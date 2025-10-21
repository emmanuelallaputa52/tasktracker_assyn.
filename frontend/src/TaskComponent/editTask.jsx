import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

function EditTask() {
  const { id } = useParams();
  const [form, setForm] = useState({ task_title: "", due_date: "" });
  const navigate = useNavigate();

  useEffect(() => {
    fetchTask();
  }, []);

  const fetchTask = async () => {
    try {
      const res = await API.get(`/${id}`);
      setForm(res.data[0]); 
    } catch (error) {
      console.error("Error fetching task:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/${id}`, form);
      navigate("/");
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  return (
    <div>
      <h4>Edit Task</h4>
      <form onSubmit={handleSubmit} className="mt-3">
        <input
          className="form-control mb-2"
          name="task_title"
          placeholder="Task Title"
          value={form.task_title}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-2"
          name="due_date"
          placeholder="Due Date"
          value={form.due_date}
          onChange={handleChange}
          required
        />
        <button className="btn btn-success">Update</button>
      </form>
    </div>
  );
}

export default EditTask;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AddTask() {
  const [form, setForm] = useState({ task_title: "", due_date: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/", form); // assuming your backend expects taskTitle and due_Date
      navigate("/");
    } catch (err) {
      console.error("Error creating task:", err); // logs the 500 error
    }
  };

  return (
    <div>
      <h4>ADD TASK</h4>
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
        <button className="btn btn-success">Add</button>
      </form>
    </div>
  );
}

export default AddTask;

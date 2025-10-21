 import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import API from "../api"

function TaskList() {
    const [tasks, setTask] = useState([]); 

    useEffect(() => {
        fetchTask();
    }, []);

    const fetchTask = async () => {
        const res = await API.get("/");
        const data = res.data;

        const TasksArray = Array.isArray(data) ? data : [data];
        setTask(TasksArray);
    };

    const deleteTask = async (id) => {
        await API.delete(`/${id}`); 
        fetchTask();
    };

    return (
        <div>
            <h4>All Tasks</h4>
            <table className="table table-bordered table-striped mt-3">
                <thead className="table-dark">
                    <tr>
                        <th>Id</th>
                        <th>Task_Title</th>
                        <th>Due_Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map((s) => (
                        <tr key={s.id}>
                            <td>{s.id}</td>
                            <td>{s.task_title}</td>
                            <td>{s.due_date}</td>
                            <td>
                                <Link to={`/edit/${s.id}`} className="btn btn-warning btn-sm me-2">Edit</Link>
                                <button className="btn btn-danger btn-sm" onClick={() => deleteTask(s.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
};

export default TaskList;

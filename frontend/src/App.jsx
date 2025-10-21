import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import AddTask from "./TaskComponent/addTask"
import EditTask from "./TaskComponent/editTask"
import TaskList from "./TaskComponent/TaskList"

function App() {
  return (
    <BrowserRouter>
      <div className="container mt-4">
        <h2>TASK TRACKER</h2>
        <nav className="mb-3">
          <Link to={'/'} className="btn btn-primary me-2">LIST OF TASKS</Link> 
          <Link to={'/add'} className="btn btn-success">ADD NEW TASK</Link>
        </nav>

        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/add" element={<AddTask />} /> 
          <Route path="/edit/:id" element={<EditTask />} /> 
        </Routes>
      </div> 
    </BrowserRouter>
  )
};

export default App;

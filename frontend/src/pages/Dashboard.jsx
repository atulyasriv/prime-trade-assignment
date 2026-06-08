import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const token = localStorage.getItem("token");

  if (!token) {
    return <h3>Please Login First</h3>;
  }

  const logout = () => {
    localStorage.removeItem("token");
    alert("Logged Out");
    window.location.reload();
  };

  const loadTasks = async () => {
    try {
      const res = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data.tasks);
    } catch (err) {
      console.log(err);
    }
  };

  const createTask = async () => {
    try {
      await API.post(
        "/tasks",
        {
          title,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Task Created Successfully");

      setTitle("");
      setDescription("");

      loadTasks();
    } catch (err) {
      alert("Failed to create task");
    }
  };

  const updateTask = async (id, currentTitle, currentDescription) => {
    const newTitle = prompt("Enter new title", currentTitle);

    if (!newTitle) return;

    const newDescription = prompt("Enter new description", currentDescription);

    if (!newDescription) return;

    try {
      await API.put(
        `/tasks/${id}`,
        {
          title: newTitle,
          description: newDescription,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Task Updated Successfully");

      loadTasks();
    } catch (err) {
      alert("Failed to update task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Task Deleted Successfully");

      loadTasks();
    } catch (err) {
      alert("Failed to delete task");
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={logout}>Logout</button>

      <br />
      <br />

      <input
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <input
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />

      <button onClick={createTask}>Create Task</button>

      <hr />

      {tasks.length === 0 ? (
        <p>No Tasks Found</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <button
              onClick={() => updateTask(task.id, task.title, task.description)}
            >
              Edit
            </button>{" "}
            <button onClick={() => deleteTask(task.id)}>Delete</button>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;

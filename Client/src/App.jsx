import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Sidebar from "./components/Sidebar";

import {
  getTodos,
  addTodo,
  toggleTodo,
  deleteTodo
} from "./api";

import "./index.css";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("user") !== null
  );

  const [authPage, setAuthPage] = useState("login");

  const [tasks, setTasks] = useState([]);



  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser?.id) {
      loadTodos(storedUser.id);
    } else {
      setTasks([]);
    }
  }, [isLoggedIn]);

  const loadTodos = async (userId) => {
    try {
      const res = await getTodos(userId);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

 

  const addTask = async (title) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const res = await addTodo(storedUser.id, title);
    setTasks(prev => [...prev, res.data]);
  };

  const deleteTask = async (id) => {
    await deleteTodo(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  

  const toggleTask = async (id) => {
    const res = await toggleTodo(id);

    setTasks(prev =>
      prev.map(t => t.id === id ? res.data : t)
    );
  };

 

  const logout = () => {
    localStorage.removeItem("user");
    setTasks([]);
    setIsLoggedIn(false);
  };

 

  if (!isLoggedIn) {

    if (authPage === "register") {
      return (
        <Register goToLogin={() => setAuthPage("login")} />
      );
    }

    return (
      <Login
        onLogin={() => setIsLoggedIn(true)}
        goToRegister={() => setAuthPage("register")}
      />
    );
  }

 

  return (
    <div className="app-layout">

      <Sidebar logout={logout} />

      <div className="main">
  <div className="dashboard">

    <div className="task-header">
      <div>
        <h1>Today</h1>
        <p className="task-count">{tasks.length} Tasks</p>
      </div>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>

    <TaskForm addTask={addTask} />

    <div className="task-list">
      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />
    </div>

  </div>
</div>

    </div>
  );
}

export default App;
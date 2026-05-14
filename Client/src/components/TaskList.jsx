import TaskItem from "./TaskItem";

export default function TaskList({ tasks, deleteTask, toggleTask }) {

  if (tasks.length === 0) {
    return <p>No tasks yet...</p>;
  }

  return (
    <>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      ))}
    </>
  );
}

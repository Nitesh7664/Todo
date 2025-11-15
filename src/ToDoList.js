import React, { useState } from "react";

function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  function handleAddTask() {
    setTasks([...tasks, newTask]);
    setNewTask("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleAddTask();
    }
  }

  function handleDeleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  function handleEditTask(index, newTask) {
    setTasks(tasks.map((task, i) => (i === index ? newTask : task)));
  }

  function handleMoveTaskUp(index) {
    if (index === 0) return; // Can't move up if already at the top
    const newTasks = [...tasks];
    [newTasks[index - 1], newTasks[index]] = [newTasks[index], newTasks[index - 1]];
    setTasks(newTasks);
  }

  function handleMoveTaskDown(index) {
    if (index === tasks.length - 1) return; // Can't move down if already at the bottom
    const newTasks = [...tasks];
    [newTasks[index], newTasks[index + 1]] = [newTasks[index + 1], newTasks[index]];
    setTasks(newTasks);
  }

  return (
    <div>
      <h1>To Do List</h1>
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleAddTask}>Add Task</button>
      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}{" "}
            <button onClick={() => handleDeleteTask(index)}>Delete</button>{" "}
            <button onClick={() => handleEditTask(index, newTask)}>Edit</button>{" "}
            <button onClick={() => handleMoveTaskUp(index)}>Up</button>{" "}
            <button onClick={() => handleMoveTaskDown(index)}>Down</button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;

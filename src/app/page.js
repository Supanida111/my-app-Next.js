"use client";
import { useState } from "react";
import styles from "./page.module.css";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // เพิ่ม 
  const addTask = () => {
    if (input.trim() === "") return;
    const newTask = { text: input, done: false };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  // ลบ
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // ขีด
  const toggleDone = (index) => {
    const newTasks = tasks.map((task, i) =>
      i === index ? { ...task, done: !task.done } : task
    );
    setTasks(newTasks);
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Todo List App</h1>

      <div className={styles.inputRow}>
        <input
          type="text"
          className={styles.input}
          placeholder="Enter a new task.."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className={styles.button} onClick={addTask}>
          Add
        </button>
      </div>

      <ul className={styles.list}>
        {tasks.map((task, index) => (
          <li key={index} className={styles.item}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleDone(index)}
            />
            <span className={task.done ? styles.done : ""}>{task.text}</span>
            <button
              className={styles.deleteButton}
              onClick={() => deleteTask(index)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}


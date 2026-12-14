import React, { useState, useEffect } from "react";
import AddTodo from "./AddTodo";
import TodoList from "./TodoList";
import styles from "./TodoApp.module.css";

let nextId = 3;

export default function TodoApp() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Learn React Hooks",
      completed: false,
    },
    {
      id: 2,
      text: "Build a React project",
      completed: true,
    },
  ]);

  function handleAdd(text) {
    if (!text.trim()) return;

    setTodos((prevTodos) => [
      ...prevTodos,
      {
        id: nextId++,
        text: text.trim(),
        completed: false,
      },
    ]);
  }

  function handleToggle(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function handleDelete(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  useEffect(() => {
    document.title = `TaskHub (${todos.length})`;
  }, [todos.length]);

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>My Todos</h2>

      <AddTodo onAdd={handleAdd} />

      <div className={styles.listContainer}>
        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </section>
  );
}

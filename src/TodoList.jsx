import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return (
      <p
        style={{
          textAlign: "center",
          color: "#888",
          padding: "20px",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        No todos yet. Add a new task to get started!
      </p>
    );
  }

  return (
    <ul
      style={{
        paddingLeft: 0,
        listStyle: "none",
        margin: 0,
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      {todos.map((todo) => (
        <li key={todo.id}>
          <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}

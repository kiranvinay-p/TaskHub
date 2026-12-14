import React from "react";
import UserProfile from "./UserProfile";
import TodoApp from "./TodoApp";
import QuoteFetcher from "./QuoteFetcher";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1 className="heading">TaskHub</h1>

      <div className="container">
        <UserProfile
          name="Maya Patel"
          role="Frontend Intern"
          avatarSrc="https://img.freepik.com/premium-vector/people-happy-face-woman-icon_24640-19185.jpg"
        />

        <TodoApp />

        <QuoteFetcher />
      </div>
    </div>
  );
}

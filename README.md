# 🚀 TaskHub – React Task Management App

TaskHub is a simple and interactive task management application built with React. It demonstrates essential React concepts such as functional components, props, state management, event handling, component communication, immutable state updates, and side effects using React Hooks.

The application allows users to manage their daily tasks, view a user profile, and get motivational quotes through API integration.

## ✨ Features

### 👤 User Profile

- Displays user name, role, and avatar.
- Uses props to pass user information.
- Supports default values and placeholder avatars.
- Built as a stateless functional component.

### ✅ Todo Management

- Add new tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Display task status (Pending / Done).
- Show a helpful message when the task list is empty.
- Uses immutable state updates with `map()`, `filter()`, and the spread operator.

### 💡 Motivational Quotes

- Fetches a random motivational quote when the application loads.
- Displays quote content and author.
- Handles loading and error states.
- Uses the `useEffect` Hook for API data fetching.

### 🎨 Styling

- CSS Modules for scoped component styling.
- Styled Components for reusable dynamic styling.
- Conditional styling for todo items and their completion status.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- CSS Modules
- Styled Components
- React Hooks (`useState`, `useEffect`)
- Fetch API
- Vite

## 📂 Project Structure

```text
TaskHub/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.module.css
│   │
│   ├── UserProfile.jsx
│   ├── UserProfile.module.css
│   │
│   ├── TodoApp.jsx
│   ├── TodoApp.module.css
│   ├── AddTodo.jsx
│   ├── TodoList.jsx
│   ├── TodoItem.jsx
│   │
│   ├── QuoteFetcher.jsx
│   │
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/TaskHub.git
```

**2. Navigate to the project directory**

```bash
cd TaskHub
```

**3. Install dependencies**

```bash
npm install
```

**4. Install Styled Components**

```bash
npm install styled-components
```

**5. Start the development server**

```bash
npm run dev
```

**6. Open the application**

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## 🧠 React Concepts Practiced

| Concept               | Implementation                     |
| --------------------- | ---------------------------------- |
| Functional Components | All application components         |
| Props                 | UserProfile, TodoItem              |
| useState              | Todo management and input handling |
| useEffect             | Document title and quote fetching  |
| Lifting State Up      | TodoApp manages todo state         |
| Event Handling        | Add, Toggle, Delete                |
| Controlled Components | AddTodo                            |
| Immutable Updates     | map(), filter(), spread operator   |
| Conditional Rendering | Loading, Error, Empty List         |
| API Integration       | Fetch API                          |
| Component Styling     | CSS Modules and Styled Components  |

## 🔗 API Integration

TaskHub uses the Quotable API to retrieve random motivational quotes.

API Endpoint:

```text
https://api.quotable.io/random
```

The quote component handles loading, successful responses, and API errors.

**Note:** The external API requires internet connectivity and its availability may vary.

## 🎯 Learning Objective

The main objective of this project is to strengthen fundamental React concepts through a practical application while understanding component-based architecture, one-way data flow, state management, and side effects.

## 👨‍💻 Author

Developed as part of my journey in learning and practicing React.js.

If you find this project useful, feel free to ⭐ the repository!

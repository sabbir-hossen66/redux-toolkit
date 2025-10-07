"use client";
import AddTodo from "@/components/AddTodo";
import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>📝 Redux Toolkit Todo App</h1>
        <p>Next.js + TypeScript + Redux Toolkit</p>
      </header>

      <div className="container">
        <AddTodo />
        <TodoList />
      </div>

      <footer className="app-footer">
        <p>Made with ❤️ using Next.js & Redux Toolkit</p>
        <p className="tip">💡 Tip: Double-click করে todo edit করতে পারবে</p>
      </footer>
    </main>
  );
}

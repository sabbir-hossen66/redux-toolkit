"use client";
import {
  clearCompleted,
  completeAll,
  setFilter,
} from "@/lib/features/todos/todoSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos, filter } = useAppSelector((state) => state.todos);
  const dispatch = useAppDispatch();

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // 'all'
  });

  // Stats calculate করি
  const totalTodos = todos.length;
  const activeTodos = todos.filter((t) => !t.completed).length;
  const completedTodos = todos.filter((t) => t.completed).length;

  return (
    <div className="todo-list">
      {/* Header with Stats */}
      <div className="list-header">
        <h2>Todo List</h2>
        <div className="stats">
          <span>মোট: {totalTodos}</span>
          <span>বাকি: {activeTodos}</span>
          <span>শেষ: {completedTodos}</span>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => dispatch(setFilter("all"))}
        >
          সব
        </button>
        <button
          className={`filter-btn ${filter === "active" ? "active" : ""}`}
          onClick={() => dispatch(setFilter("active"))}
        >
          বাকি আছে
        </button>
        <button
          className={`filter-btn ${filter === "completed" ? "active" : ""}`}
          onClick={() => dispatch(setFilter("completed"))}
        >
          শেষ হয়েছে
        </button>
      </div>

      {/* Todo List */}
      {filteredTodos.length === 0 ? (
        <div className="empty-state">
          <p>
            {filter === "all" && "কোনো Todo নেই! নতুন Todo যোগ করো 😊"}
            {filter === "active" && "সব কাজ শেষ! 🎉"}
            {filter === "completed" && "এখনো কোনো কাজ শেষ হয়নি"}
          </p>
        </div>
      ) : (
        <ul className="todos">
          {filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}

      {/* Action Buttons */}
      {todos.length > 0 && (
        <div className="list-actions">
          <button
            onClick={() => dispatch(completeAll())}
            className="action-btn"
          >
            {todos.every((t) => t.completed)
              ? "❌ সব Unmark করো"
              : "✓ সব Complete করো"}
          </button>
          {completedTodos > 0 && (
            <button
              onClick={() => {
                if (
                  confirm(`${completedTodos}টি completed todo delete করবে?`)
                ) {
                  dispatch(clearCompleted());
                }
              }}
              className="action-btn danger"
            >
              🗑️ Completed Clear করো
            </button>
          )}
        </div>
      )}
    </div>
  );
}

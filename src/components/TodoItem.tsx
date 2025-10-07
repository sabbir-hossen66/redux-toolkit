"use client";
import {
  deleteTodo,
  editTodo,
  toggleTodo,
} from "@/lib/features/todos/todoSlice";
import { useAppDispatch } from "@/lib/hooks";
import { Todo } from "@/types/todo";
import { useState } from "react";

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const dispatch = useAppDispatch();

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this todo?")) {
      dispatch(deleteTodo(todo.id));
    }
  };
  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  // Edit save করা
  const handleSave = () => {
    if (editText.trim() === "") {
      alert("Todo text খালি রাখা যাবে না!");
      return;
    }
    dispatch(editTodo({ id: todo.id, text: editText.trim() }));
    setIsEditing(false);
  };
  const handleCancel = () => {
    setIsEditing(false);
    setEditText(todo.text);
  };
  return (
    <li className="todo-item">
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="todo-checkbox"
        />

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-input"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
          />
        ) : (
          <span
            className={`todo-text ${todo.completed ? "completed" : ""}`}
            onDoubleClick={handleEdit}
          >
            {todo.text}
          </span>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button onClick={handleSave} className="save-btn" title="Save">
              ✓
            </button>
            <button
              onClick={handleCancel}
              className="cancel-btn"
              title="Cancel"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button onClick={handleEdit} className="edit-btn" title="Edit">
              ✏️
            </button>
            <button
              onClick={handleDelete}
              className="delete-btn"
              title="Delete"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </li>
  );
}

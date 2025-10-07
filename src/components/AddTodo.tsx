"use client";
import { addTodo } from "@/lib/features/todos/todoSlice";
import { useAppDispatch } from "@/lib/hooks";
import { FormEvent, useState } from "react";

export default function AddTodo() {
  const [text, setText] = useState("");
  const dispatch = useAppDispatch();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (text.trim() === "") {
      alert("Please enter a todo");
      return;
    }
    dispatch(addTodo(text.trim()));
    setText("");
  };

  return (
    <div>
      <h2>নতুন Todo যোগ করো</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="what do you do..."
          className="todo-input"
          autoFocus
        />
        <button type="submit" className="add-btn">
          ➕ যোগ করো
        </button>
      </form>
    </div>
  );
}

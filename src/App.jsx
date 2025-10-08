import React, { useReducer, useState } from "react";
import "./App.css";

// اکشن‌ها
const ACTIONS = {
  ADD: "add",
  TOGGLE: "toggle",
  REMOVE: "remove",
  THEME: "theme",
};

// reducer
function reducer(todos, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      return [
        ...todos,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
          dark: false,
        },
      ];
    case ACTIONS.TOGGLE:
      return todos.map((t) =>
        t.id === action.id ? { ...t, completed: !t.completed } : t
      );
    case ACTIONS.REMOVE:
      return todos.filter((t) => t.id !== action.id);
    case ACTIONS.THEME:
      return todos.map((t) =>
        t.id === action.id ? { ...t, dark: !t.dark } : t
      );
    default:
      return todos;
  }
}

export default function App() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim()) {
      dispatch({ type: ACTIONS.ADD, payload: input });
      setInput("");
    }
  };

  return (
    <div className="app">
      <h1 className="title">Course TodoList</h1>

      <div className="input-group">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="input"
          placeholder="Add a course..."
        />
        <button onClick={handleAdd} className="btn add">
          Add
        </button>
      </div>

      <ul className="list">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`item ${todo.dark ? "dark" : "light"}`}
          >
            <div className="left">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: ACTIONS.TOGGLE, id: todo.id })}
              />
              <span className={todo.completed ? "completed" : ""}>
                {todo.text}
              </span>
            </div>

            <div className="actions">
              <input
                type="button"
                value="Remove"
                className="btn remove"
                onClick={() =>
                  dispatch({ type: ACTIONS.REMOVE, id: todo.id })
                }
              />
              <input
                type="button"
                value="Theme"
                className="btn theme"
                onClick={() =>
                  dispatch({ type: ACTIONS.THEME, id: todo.id })
                }
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

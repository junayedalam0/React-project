import { useState, useEffect } from "react";
import "./todo.css";

const SetTodo = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEdittext] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addToDo = () => {
    if (input.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: input,
          completed: false,
        },
      ]);
      setInput("");
    }
  };

  const toggleToDo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const clearTOdo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEdittext(todo.text);
  };
  const saveEdit = () => {
    setTodos(
      todos.map((todo) =>
        todo.id === editId ? { ...todo, text: editText } : todo,
      ),
    );
    setEditId(null);
    setEdittext("");
  };
  const cancelEdit = () => {
    setEditId(null);
    setEdittext("");
  };

  return (
    <div className="parent">
      <h1>All To-Do's ({todos.length})</h1>

      <p>
        {activeCount} active, {completedCount} done
      </p>

      <div>
        <input
          className="inToDo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add New To-Do..."
        />

        <button onClick={addToDo} className="add-btn">
          Add
        </button>
        <button onClick={clearCompleted}>Clear All Completed</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{ background: todo.completed ? "#f8f9fa" : "white" }}
          >
            <input
              className="outToDo"
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleToDo(todo.id)}
            />

            {editId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEdittext(e.target.value)}
                />

                <button onClick={saveEdit}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    opacity: todo.completed ? 0.6 : 1,
                  }}
                >
                  {todo.text}
                </span>

                <button onClick={() => startEdit(todo)}>Edit</button>
                <button onClick={() => clearTOdo(todo.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p style={{ textAlign: "center", color: "#666" }}>
          No todos yet! Add one above
        </p>
      )}
    </div>
  );
};

export default SetTodo;

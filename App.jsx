import React, { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import useLocalStorage from "./hooks/useLocalStorage";

const App = () => {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const addTodo = (text, priority) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        completed: false,
        priority,
      },
    ]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos
    .filter(todo => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    })
    .filter(todo =>
      todo.text.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="app">
      <h1>Advanced Interactive Todo</h1>

      <TodoInput addTodo={addTodo} />
      <TodoFilter
        setFilter={setFilter}
        setSearch={setSearch}
        clearCompleted={clearCompleted}
        count={todos.filter(t => !t.completed).length}
      />
      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
        editTodo={editTodo}
      />
    </div>
  );
};

export default App;